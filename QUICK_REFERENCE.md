# EventSync - Quick Reference Guide

## 🚀 Quick Start

### 1. Start the Server
```bash
cd C:\Users\dushm\OneDrive\Desktop\eventsync
npm start
# OR
node server.js
# OR
Double-click: START.bat
```

### 2. Access Application
```
Open your browser: http://localhost:5000
```

### 3. Create Account
- Click "Register" on the login page
- Enter: Name, Email, Password, Role
- Submit

### 4. Create Event
- Login to dashboard
- Click "Create Event"
- Fill: Title, Category, Description, Date, Location
- Submit

---

## 📋 Server Status

- **Server Status**: ✅ Running
- **Process ID**: 16796
- **Port**: 5000
- **URL**: http://localhost:5000
- **Database**: eventdb (Connected)

---

## 🔑 Important Credentials

### MySQL Database
```
Host:     localhost
User:     root
Password: 1158
Database: eventdb
```

### JWT Token Details
```
Secret:   eventsync-veltech-cse2023-secret-2026
Expiry:   24 hours
Format:   Bearer <token>
```

---

## 📁 Key Files Location

| File | Purpose |
|------|---------|
| `server.js` | Main application server |
| `.env` | Configuration file |
| `config/db.js` | Database connection |
| `init-db.js` | Database setup script |
| `public/html/auth.html` | Login/Register page |
| `public/html/dashboard.html` | Main application |
| `START.bat` | Quick start script (Windows) |

---

## 🔧 Common Tasks

### Check If Server Is Running
```bash
Get-Process node
# Should show: node process with ID
```

### Stop the Server
```bash
Get-Process node | Stop-Process
```

### Restart the Server
```bash
Get-Process node | Stop-Process
Start-Sleep -Seconds 2
node server.js
```

### Reinitialize Database
```bash
node init-db.js
```

### View Server Logs
- Keep server running in terminal
- Watch console output for real-time logs

### Test API Endpoint
```bash
# Register
Invoke-WebRequest -Uri "http://localhost:5000/api/register" -Method POST `
  -Headers @{"Content-Type"="application/json"} `
  -Body '{"name":"Test","email":"test@example.com","password":"test123","role":"user"}'

# Login
Invoke-WebRequest -Uri "http://localhost:5000/api/login" -Method POST `
  -Headers @{"Content-Type"="application/json"} `
  -Body '{"email":"test@example.com","password":"test123"}'
```

---

## 🐛 Quick Troubleshooting

### Server Won't Start
```bash
# Check if port is in use
netstat -ano | findstr 5000

# Stop existing process
Get-Process node | Stop-Process -Force

# Restart server
node server.js
```

### Database Connection Error
```bash
# Verify database exists
mysql -u root -p1158 -e "SHOW DATABASES;"

# Reinitialize if needed
node init-db.js
```

### Port 5000 Already in Use
```bash
# Find process using port 5000
Get-NetTCPConnection -LocalPort 5000 | Get-Process

# Kill the process
Get-Process -Id <PID> | Stop-Process -Force
```

---

## 📊 API Quick Commands

### Headers Required
```
Authorization: Bearer <your_jwt_token>
Content-Type: application/json
```

### Test Get Events
```bash
$token = "your_jwt_token_here"
Invoke-WebRequest -Uri "http://localhost:5000/api/events" `
  -Headers @{"Authorization"="Bearer $token"}
```

### Create Event
```bash
$body = @{
    title = "Tech Meeting"
    category = "Technology"
    description = "Monthly tech meeting"
    event_date = "2024-06-15 10:00:00"
    location = "Office A"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:5000/api/events" -Method POST `
  -Headers @{"Authorization"="Bearer <token>"; "Content-Type"="application/json"} `
  -Body $body
```

---

## 💾 Database Quick Queries

### View All Users
```sql
SELECT id, name, email, role, created_at FROM users;
```

### View All Events
```sql
SELECT e.id, e.title, e.category, e.event_date, 
       u.name as created_by FROM events e 
JOIN users u ON e.created_by = u.id;
```

### View User Registrations
```sql
SELECT r.user_id, e.title, e.event_date 
FROM registrations r 
JOIN events e ON r.event_id = e.id 
WHERE r.user_id = 1;
```

### Count Statistics
```sql
SELECT 
    (SELECT COUNT(*) FROM users) as total_users,
    (SELECT COUNT(*) FROM events) as total_events,
    (SELECT COUNT(*) FROM registrations) as total_registrations;
```

---

## 🔄 Real-time Features

### Socket.io Events
The application uses the following Socket.io events:

**Emitted by Server:**
- `userRegistered` - New user registration
- `newRegistration` - User registers for event
- `eventDeleted` - Event is deleted

**Listened by Client:**
- `connect` - User connects
- `disconnect` - User disconnects
- Real-time updates for events

---

## 📱 Frontend URLs

| Page | URL | Purpose |
|------|-----|---------|
| Login | `/` | User authentication |
| Register | `/` | Create new account |
| Dashboard | `/dashboard` | Main application |

---

## ⚙️ Configuration Reference

### .env Variables
```
PORT=5000                           # Server port
DB_HOST=localhost                   # Database host
DB_USER=root                        # MySQL user
DB_PASSWORD=1158                    # MySQL password (YOUR PASSWORD)
DB_NAME=eventdb                     # Database name
```

### Server Port
Can be changed by modifying `.env` PORT variable

### Database Name
Can be changed by modifying `.env` DB_NAME variable

---

## 🔐 Security Checklist

- ✅ Passwords are hashed with bcryptjs
- ✅ JWT tokens expire after 24 hours
- ✅ All API endpoints are protected
- ✅ SQL injection prevention via parameterized queries
- ✅ CORS enabled for Socket.io
- ✅ Role-based access control (user/admin)

---

## 📞 Need Help?

1. **Check Logs**: Look at server console output
2. **Verify Setup**: Check SETUP_COMPLETE.md
3. **Read Docs**: Review README.md for detailed info
4. **Restart Server**: Stop and start server again
5. **Reset Database**: Run `node init-db.js` to reset

---

## ✅ Verification Checklist

- [ ] Server is running (check with `Get-Process node`)
- [ ] Port 5000 is accessible (check with netstat)
- [ ] Database is connected (check server console)
- [ ] Frontend loads at http://localhost:5000
- [ ] Can register new user
- [ ] Can login successfully
- [ ] Can create event
- [ ] Can view events in real-time

---

**Last Updated**: 2026-03-24
**Version**: 1.0.0
**Status**: ✅ Production Ready


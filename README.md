# EventSync - Full Stack Application

A real-time event synchronization application built with Node.js, Express, Socket.io, and MySQL.

## 📋 Table of Contents
- [Features](#features)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Database Setup](#database-setup)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Frontend Usage](#frontend-usage)
- [Troubleshooting](#troubleshooting)

---

## ✨ Features

- **User Authentication** - Secure registration and login with JWT tokens
- **Event Management** - Create, read, update, and delete events
- **Real-time Synchronization** - Socket.io powered live updates across all users
- **Event Registration** - Users can register for events
- **Dashboard Statistics** - View real-time stats and analytics
- **Responsive Design** - Works on desktop and mobile devices
- **Password Security** - bcryptjs for secure password hashing
- **Role-based Access** - Support for user and admin roles

---

## 📂 Project Structure

```
eventsync/
├── config/
│   └── db.js                    # MySQL database connection
├── public/
│   ├── html/
│   │   ├── auth.html           # Login/Register page
│   │   └── dashboard.html      # Main application dashboard
│   ├── css/
│   │   ├── auth.css            # Auth page styles
│   │   └── dashboard.css       # Dashboard styles
│   └── js/
│       ├── auth.js             # Auth logic
│       ├── dashboard.js        # Dashboard logic
│       └── socket.js           # Socket.io client
├── routes/
│   └── events.js               # Event routes (if separate)
├── init-db.js                  # Database initialization script
├── server.js                   # Main application server
├── package.json                # Dependencies
├── .env                        # Environment variables
└── README.md                   # This file
```

---

## 📦 Prerequisites

Before running the application, ensure you have:

1. **Node.js** (v14 or higher)
   - Download from: https://nodejs.org/

2. **MySQL Server**
   - Download from: https://dev.mysql.com/downloads/mysql/
   - Ensure MySQL is running and accessible

3. **MySQL Workbench** (optional, for database management)
   - Download from: https://dev.mysql.com/downloads/workbench/

---

## 🔧 Installation

### Step 1: Clone the Repository
```bash
# Already done - project is in: C:\Users\dushm\OneDrive\Desktop\eventsync
```

### Step 2: Install Dependencies
```bash
cd C:\Users\dushm\OneDrive\Desktop\eventsync
npm install
```

### Step 3: Environment Configuration
The `.env` file is already configured with:
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=1158
DB_NAME=eventdb
```

---

## 🗄️ Database Setup

### Automatic Setup (Already Done)
The database has been automatically initialized with:

```bash
node init-db.js
```

This creates:
- ✅ Database: `eventdb`
- ✅ Table: `users` - User accounts and authentication
- ✅ Table: `events` - Events information
- ✅ Table: `registrations` - User-Event associations

### Manual Verification (Optional)
To verify the database in MySQL Workbench:

1. Open MySQL Workbench
2. Connect to your MySQL server (User: `root`, Password: `1158`)
3. Execute: `USE eventdb;`
4. Execute: `SHOW TABLES;`
   - You should see: users, events, registrations

---

## ⚙️ Configuration

### `.env` File Variables
```
PORT              = 5000              # Server port
DB_HOST          = localhost          # MySQL host
DB_USER          = root               # MySQL username
DB_PASSWORD      = 1158               # MySQL password
DB_NAME          = eventdb            # Database name
```

### JWT Configuration
- **Secret Key**: `eventsync-veltech-cse2023-secret-2026`
- **Token Expiry**: 24 hours
- Located in: `server.js` (line: `const JWT_SECRET = ...`)

---

## 🚀 Running the Application

### Option 1: Using Command Line
```bash
cd C:\Users\dushm\OneDrive\Desktop\eventsync
node server.js
```

### Option 2: Using Batch File (Windows)
```bash
Double-click: START.bat
```

### Option 3: Using npm Script
You can add a start script to `package.json`:
```json
"scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
}
```

Then run:
```bash
npm start
```

### Server Output
When the server starts, you should see:
```
✅ Connected to MySQL
✅ Database 'eventdb' ready
🚀 EventSync Server running on http://localhost:5000
🔐 JWT Protected: /api/events, /api/stats
📅 DateTime + Category SUPPORTED!
Connected to MySQL Database
```

### Access the Application
Open your browser and navigate to:
```
http://localhost:5000
```

---

## 📡 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/register
Content-Type: application/json

{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securePassword123",
    "role": "user"
}
```

Response:
```json
{
    "message": "User registered successfully"
}
```

#### Login User
```http
POST /api/login
Content-Type: application/json

{
    "email": "john@example.com",
    "password": "securePassword123"
}
```

Response:
```json
{
    "message": "Login successful",
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
        "id": 1,
        "name": "John Doe",
        "email": "john@example.com",
        "role": "user"
    }
}
```

### Events Endpoints (Protected - Requires JWT Token)

#### Get All Events
```http
GET /api/events
Authorization: Bearer <token>
```

Response:
```json
[
    {
        "id": 1,
        "title": "Tech Conference 2024",
        "category": "Technology",
        "description": "Annual tech conference",
        "event_date": "2024-06-15 10:00:00",
        "location": "Convention Center",
        "created_by": 1,
        "created_by_name": "John Doe",
        "created_at": "2024-01-10 12:00:00"
    }
]
```

#### Create Event
```http
POST /api/events
Authorization: Bearer <token>
Content-Type: application/json

{
    "title": "Tech Conference 2024",
    "category": "Technology",
    "description": "Annual tech conference",
    "event_date": "2024-06-15 10:00:00",
    "location": "Convention Center"
}
```

#### Update Event
```http
PUT /api/events/:id
Authorization: Bearer <token>
Content-Type: application/json

{
    "title": "Tech Conference 2024 - Updated",
    "category": "Technology",
    "description": "Updated description",
    "event_date": "2024-06-15 10:00:00",
    "location": "Convention Center"
}
```

#### Delete Event
```http
DELETE /api/events/:id
Authorization: Bearer <token>
```

### Registration Endpoints (Protected)

#### Register for Event
```http
POST /api/register-event
Authorization: Bearer <token>
Content-Type: application/json

{
    "event_id": 1
}
```

#### Get User Registrations
```http
GET /api/user-registrations/:user_id
Authorization: Bearer <token>
```

### Dashboard Endpoints (Protected)

#### Get Statistics
```http
GET /api/stats
Authorization: Bearer <token>
```

Response:
```json
{
    "totalEvents": 10,
    "totalRegistrations": 45,
    "activeUsers": 12,
    "todayUsers": 3,
    "eventsPerSec": "12K",
    "avgLatency": "0.8ms",
    "uptime": "99.99%"
}
```

---

## 🎨 Frontend Usage

### Login Page (`/`)
1. Enter your email and password
2. Click "Login" to access the dashboard
3. Or click "Don't have an account? Register" to create a new account

### Registration Page
1. Enter your name
2. Enter your email
3. Enter a secure password
4. Select your role (user or admin)
5. Click "Register"

### Dashboard (`/dashboard`)

#### Create Event
1. Click "Create Event" button
2. Fill in event details:
   - **Title**: Event name
   - **Category**: Event category (Technology, Sports, etc.)
   - **Description**: Event description
   - **Date & Time**: Event date and time
   - **Location**: Event location
3. Click "Create Event"

#### View Events
- All events are displayed in a list/card view
- Shows event title, date, location, and creator
- Real-time updates when events are created/updated

#### Edit Event
1. Click the "Edit" button on an event
2. Modify the event details
3. Click "Save" to update
4. Changes are broadcast to all users in real-time

#### Delete Event
1. Click the "Delete" button on an event
2. Confirm deletion
3. Event is removed immediately

#### Register for Event
1. Click "Register" button on any event
2. Your registration is saved
3. View all registered events in "My Events" section

#### View Statistics
- Dashboard shows real-time statistics:
  - Total events
  - Total registrations
  - Active users
  - Today's new users

---

## 🐛 Troubleshooting

### Server won't start

**Error**: "ECONNREFUSED - Connection refused"
```
Solution: 
1. Ensure MySQL is running
2. Check MySQL credentials in .env file
3. Verify database 'eventdb' exists
```

**Error**: "EADDRINUSE - Port 5000 already in use"
```
Solution:
1. Kill the existing process:
   Get-Process node | Stop-Process
2. Restart the server
```

### Database Connection Error

**Error**: "Access denied for user 'root'@'localhost'"
```
Solution:
1. Verify MySQL password in .env (should be: 1158)
2. Ensure MySQL service is running
3. Check MySQL user 'root' exists with correct password
```

**Error**: "Unknown database 'eventdb'"
```
Solution:
1. Run: node init-db.js
2. This will create the database and tables
```

### Port 5000 Already in Use

```bash
# On Windows (PowerShell):
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process

# Or find and kill the Node process:
Get-Process node | Stop-Process -Force
```

### CORS Issues
If you're getting CORS errors, it's likely a separate frontend domain. The server has CORS enabled for all origins in Socket.io configuration.

### Socket.io Connection Issues
1. Ensure server is running on http://localhost:5000
2. Check browser console for error messages
3. Verify JavaScript is enabled in browser
4. Clear browser cache and refresh

---

## 📊 Database Schema

### users Table
```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### events Table
```sql
CREATE TABLE events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    description LONGTEXT,
    event_date DATETIME,
    location VARCHAR(255),
    created_by INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE
);
```

### registrations Table
```sql
CREATE TABLE registrations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    event_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_registration (user_id, event_id),
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (event_id) REFERENCES events(id)
);
```

---

## 🔐 Security Features

1. **Password Hashing**: Uses bcryptjs with salt rounds = 10
2. **JWT Authentication**: Secure token-based authentication
3. **Token Expiry**: Tokens expire after 24 hours
4. **SQL Injection Prevention**: Uses parameterized queries
5. **CORS Protection**: Configured for allowed origins
6. **Password Validation**: Bcrypt comparison on login

---

## 📞 Support & Help

For issues:
1. Check the server console for error messages
2. Review the `.env` file for correct configuration
3. Verify MySQL is running and accessible
4. Check that port 5000 is not blocked
5. Clear browser cache if facing UI issues

---

## 📝 Notes

- The application uses real-time Socket.io for live event synchronization
- All API endpoints (except /api/register and /api/login) require JWT authentication
- Passwords are never stored in plain text
- Events created by users are linked to their user ID
- Users can only delete their own events (unless they are admin)

---

## 🎯 Next Steps

1. **Access Application**: Open http://localhost:5000 in your browser
2. **Create Account**: Register with a new account
3. **Create Events**: Start creating and managing events
4. **Test Real-time**: Open multiple browser tabs to see real-time updates
5. **Explore Dashboard**: Check statistics and event management features

---

**Application**: EventSync Real-time Event Manager
**Status**: ✅ Ready for Use
**Last Updated**: 2026-03-24


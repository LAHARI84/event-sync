const mysql = require('mysql2');
require('dotenv').config();

// Connect to MySQL without database to create it
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
});

db.connect((err) => {
    if (err) {
        console.error('❌ Connection failed:', err);
        process.exit(1);
    }
    console.log('✅ Connected to MySQL');
    
    // Create database
    db.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`, (err) => {
        if (err) {
            console.error('❌ Database creation failed:', err);
            process.exit(1);
        }
        console.log(`✅ Database '${process.env.DB_NAME}' ready`);
        
        // Use the database
        db.query(`USE ${process.env.DB_NAME}`, (err) => {
            if (err) {
                console.error('❌ Failed to use database:', err);
                process.exit(1);
            }
            
            // Drop existing tables if they exist (in reverse dependency order)
            db.query('DROP TABLE IF EXISTS login_history', (err) => {
                if (err) {
                    console.error('❌ Failed to drop login_history table:', err);
                    process.exit(1);
                }
                console.log('✅ Dropped login_history table');
                
                db.query('DROP TABLE IF EXISTS registrations', (err) => {
                    if (err) {
                        console.error('❌ Failed to drop registrations table:', err);
                        process.exit(1);
                    }
                    console.log('✅ Dropped registrations table');
                    
                    db.query('DROP TABLE IF EXISTS events', (err) => {
                        if (err) {
                            console.error('❌ Failed to drop events table:', err);
                            process.exit(1);
                        }
                        console.log('✅ Dropped events table');
                        
                        db.query('DROP TABLE IF EXISTS users', (err) => {
                            if (err) {
                                console.error('❌ Failed to drop users table:', err);
                                process.exit(1);
                            }
                            console.log('✅ Dropped users table');
                            
                            // Create users table
                            const usersTable = `
                                CREATE TABLE users (
                                    id INT AUTO_INCREMENT PRIMARY KEY,
                                    name VARCHAR(100) NOT NULL,
                                    email VARCHAR(100) UNIQUE NOT NULL,
                                    password VARCHAR(255) NOT NULL,
                                    role VARCHAR(50) DEFAULT 'user',
                                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                                )
                            `;
                            
                            db.query(usersTable, (err) => {
                                if (err) {
                                    console.error('❌ Users table creation failed:', err);
                                    process.exit(1);
                                }
                                console.log('✅ Users table created');
                                
                                // Create events table
                                const eventsTable = `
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
                                    )
                                `;
                                
                                db.query(eventsTable, (err) => {
                                    if (err) {
                                        console.error('❌ Events table creation failed:', err);
                                        process.exit(1);
                                    }
                                    console.log('✅ Events table created');
                                    
                                    // Create registrations table
                                    const registrationsTable = `
                                        CREATE TABLE registrations (
                                            id INT AUTO_INCREMENT PRIMARY KEY,
                                            user_id INT NOT NULL,
                                            event_id INT NOT NULL,
                                            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                                            UNIQUE KEY unique_registration (user_id, event_id),
                                            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                                            FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE
                                        )
                                    `;
                                    
                                    db.query(registrationsTable, (err) => {
                                        if (err) {
                                            console.error('❌ Registrations table creation failed:', err);
                                            process.exit(1);
                                        }
                                        console.log('✅ Registrations table created');
                                        console.log('');
                                        console.log('🎉 Database initialization complete!');
                                        console.log('📊 All tables created successfully');
                                        db.end();
                                        process.exit(0);
                                    });
                                });
                            });
                        });
                    });
                });
            });
        });
    });
});

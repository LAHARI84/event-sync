const mysql = require('mysql2');
require('dotenv').config();

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelayMs: 0
});

db.connect((err) => {
    if (err) {
        console.error('❌ Database connection failed:', err);
        // Retry connection after 5 seconds
        setTimeout(() => {
            console.log('🔄 Retrying database connection...');
            db.connect();
        }, 5000);
    } else {
        console.log('✅ Connected to MySQL Database');
    }
});

// Handle errors
db.on('error', (err) => {
    console.error('❌ Database error:', err);
    
    // Reconnect if connection lost
    if (err.code === 'PROTOCOL_CONNECTION_LOST') {
        console.log('🔄 Reconnecting to database...');
        db.connect();
    } else if (err.code === 'ER_CON_COUNT_ERROR') {
        console.log('⚠️ Too many connections, retrying...');
        setTimeout(() => db.connect(), 5000);
    } else if (err.code === 'ENOTFOUND') {
        console.log('❌ Database host not found');
        setTimeout(() => db.connect(), 5000);
    }
});

module.exports = db;
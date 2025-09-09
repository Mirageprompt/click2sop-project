const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const crypto = require('crypto-js');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());

// Database setup
const db = new sqlite3.Database('licenses.db');

// Create tables
db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS licenses (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            token TEXT UNIQUE NOT NULL,
            email TEXT NOT NULL,
            activated_at DATETIME,
            fingerprint TEXT,
            status TEXT DEFAULT 'pending',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);
});

// Health check
app.get('/', (req, res) => {
    res.json({ message: 'Click2SOP License Server Running' });
});

// Webhook endpoint for Gumroad
app.post('/webhook/gumroad', (req, res) => {
    // TODO: Implement Gumroad webhook logic
    console.log('Webhook received:', req.body);
    res.json({ success: true });
});

// License activation endpoint
app.post('/activate', (req, res) => {
    // TODO: Implement license activation
    console.log('Activation request:', req.body);
    res.json({ success: true });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

module.exports = app;
// Cleaned up: all declarations and routers only once, in correct order
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'smartasset',
});

db.connect(err => {
  if (err) {
    console.error('DB connection error:', err);
  } else {
    console.log('Connected to MySQL');
  }
});

// Asset lifecycle API
app.use('/api/assets', require('./assets'));
// Excel upload for assets
app.use('/api/assets', require('./excelUpload'));
// QR Code Center API
app.use('/api/qr', require('./qr'));
// Finance & Valuation API
app.use('/api/finance', require('./finance'));
// Depreciation API
app.use('/api/depr', require('./depr'));
// Security & Compliance APIs
app.use('/api/auth', require('./auth'));
app.use('/api/rbac', require('./rbac'));
app.use('/api/audit', require('./audit'));
app.use('/api/compliance', require('./compliance'));
// AI Insights API
app.use('/api/ai', require('./ai'));
// Reports Dashboard API
app.use('/api/reports', require('./reports'));
// Disposal API
app.use('/api/disposal', require('./disposal'));

// Login endpoint
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Missing credentials' });
  }
  db.query(
    'SELECT * FROM users WHERE username = ? AND password = ?',
    [username, password],
    (err, results) => {
      if (err) return res.status(500).json({ message: 'DB error' });
      if (results.length === 0) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }
      // In production, use hashed passwords and JWT
      res.json({ message: 'Login successful', user: results[0] });
    }
  );
});

// Registration endpoint
app.post('/api/register', (req, res) => {
  const { username, password, email } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Missing credentials' });
  }
  db.query(
    'INSERT INTO users (username, password, email) VALUES (?, ?, ?)',
    [username, password, email || null],
    (err, result) => {
      if (err) {
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(409).json({ message: 'Username already exists' });
        }
        return res.status(500).json({ message: 'DB error' });
      }
      db.query('SELECT * FROM users WHERE id = ?', [result.insertId], (err2, users) => {
        if (err2) return res.status(500).json({ message: 'DB error' });
        res.json({ message: 'Registration successful', user: users[0] });
      });
    }
  );
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`API server running on port ${PORT}`));
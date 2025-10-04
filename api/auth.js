// Express router for Authentication & Session endpoints
const express = require('express');
const router = express.Router();
const db = require('./db');

// Register user
router.post('/register', async (req, res) => {
  const { username, password, email } = req.body;
  try {
    await db.query('INSERT INTO users (username, password, email, status) VALUES (?, ?, ?, ?)', [username, password, email, 'active']);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Invite user
router.post('/invite', async (req, res) => {
  const { email } = req.body;
  try {
    await db.query('INSERT INTO users (email, status) VALUES (?, ?)', [email, 'invited']);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  // TODO: Add password policy, 2FA, JWT
  try {
    const [rows] = await db.query('SELECT * FROM users WHERE username=? AND password=? AND status="active"', [username, password]);
    if (!rows.length) return res.status(401).json({ error: 'Invalid credentials' });
    res.json({ success: true, user: rows[0] });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Refresh token (stub)
router.post('/refresh', (req, res) => {
  res.json({ success: true, token: 'new_token' });
});

// Logout (stub)
router.post('/logout', (req, res) => {
  res.json({ success: true });
});

// Enable 2FA (stub)
router.post('/2fa/enable', (req, res) => {
  res.json({ success: true, secret: '2fa_secret' });
});

// Verify 2FA (stub)
router.post('/2fa/verify', (req, res) => {
  res.json({ success: true });
});

module.exports = router;

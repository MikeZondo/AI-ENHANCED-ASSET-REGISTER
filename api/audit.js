// Express router for Audit endpoints
const express = require('express');
const router = express.Router();
const db = require('./db');

// Search audit logs
router.get('/', async (req, res) => {
  const { user, entity, from, to } = req.query;
  let sql = 'SELECT * FROM audit_logs WHERE 1=1';
  const params = [];
  if (user) { sql += ' AND user_id=?'; params.push(user); }
  if (entity) { sql += ' AND entity=?'; params.push(entity); }
  if (from) { sql += ' AND created_at>=?'; params.push(from); }
  if (to) { sql += ' AND created_at<=?'; params.push(to); }
  try {
    const [rows] = await db.query(sql, params);
    res.json({ logs: rows });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;

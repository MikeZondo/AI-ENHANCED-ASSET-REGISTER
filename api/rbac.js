
// Express router for RBAC endpoints
const express = require('express');
const router = express.Router();
const db = require('./db');

// List all users (admin only)
router.get('/users', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT id, username FROM users');
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Delete user (admin only)
router.delete('/users/:user_id', async (req, res) => {
  const { user_id } = req.params;
  try {
    await db.query('DELETE FROM users WHERE id=?', [user_id]);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Create role
router.post('/roles', async (req, res) => {
  const { name, description } = req.body;
  try {
    await db.query('INSERT INTO roles (name, description) VALUES (?, ?)', [name, description]);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Set role permissions
router.post('/roles/:id/perms', async (req, res) => {
  const { perms } = req.body; // array of perm_ids
  const { id } = req.params;
  try {
    await db.query('DELETE FROM role_permissions WHERE role_id=?', [id]);
    for (const perm_id of perms) {
      await db.query('INSERT INTO role_permissions (role_id, perm_id) VALUES (?, ?)', [id, perm_id]);
    }
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Assign role to user
router.post('/users/:user_id/roles/:role_id', async (req, res) => {
  const { user_id, role_id } = req.params;
  try {
    await db.query('INSERT INTO user_roles (user_id, role_id) VALUES (?, ?)', [user_id, role_id]);
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;

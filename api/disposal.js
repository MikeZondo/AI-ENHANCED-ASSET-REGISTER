// Disposal API endpoints
const express = require('express');
const router = express.Router();
const db = require('./db');

// Create disposal request
router.post('/request', (req, res) => {
  const { asset_id, method, reason, est_value } = req.body;
  db.query(
    'INSERT INTO disposal_requests (asset_id, method, reason, est_value) VALUES (?, ?, ?, ?)',
    [asset_id, method, reason, est_value],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'DB error', error: err });
      res.json({ request_id: result.insertId });
    }
  );
});

// List disposal requests
router.get('/requests', (req, res) => {
  db.query(
    'SELECT dr.*, a.item_name FROM disposal_requests dr LEFT JOIN assets a ON dr.asset_id = a.id',
    (err, results) => {
      if (err) return res.status(500).json({ message: 'DB error', error: err });
      res.json(results);
    }
  );
});

// Approve/Reject disposal request
router.patch('/request/:id', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  db.query(
    'UPDATE disposal_requests SET status=? WHERE id=?',
    [status, id],
    (err) => {
      if (err) return res.status(500).json({ message: 'DB error', error: err });
      res.json({ message: 'Request updated' });
    }
  );
});

// Record disposal
router.post('/', (req, res) => {
  const { request_id, date, proceeds, buyer, documents } = req.body;
  db.query(
    'INSERT INTO disposals (request_id, date, proceeds, buyer, documents) VALUES (?, ?, ?, ?, ?)',
    [request_id, date, proceeds, buyer, documents],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'DB error', error: err });
      res.json({ disposal_id: result.insertId });
    }
  );
});

// List disposals
router.get('/', (req, res) => {
  db.query(
    'SELECT d.*, dr.asset_id, a.item_name FROM disposals d LEFT JOIN disposal_requests dr ON d.request_id = dr.id LEFT JOIN assets a ON dr.asset_id = a.id',
    (err, results) => {
      if (err) return res.status(500).json({ message: 'DB error', error: err });
      res.json(results);
    }
  );
});

module.exports = router;

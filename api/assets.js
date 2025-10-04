// Asset Lifecycle API endpoints
const express = require('express');
const router = express.Router();
const mysql = require('mysql2');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

const db = require('./db'); // expects a db.js that exports a mysql2 connection

// Create asset
router.post('/', (req, res) => {
  const {
    item_name, category, category_id, serial_no, supplier, supplier_id, purchase_date, cost,
    cost_currency = 'USD', cost_converted = null, cost_converted_currency = null, warranty_end, location, location_id
  } = req.body;
  db.query(
    'INSERT INTO assets (item_name, category, category_id, serial_no, supplier, supplier_id, purchase_date, cost, cost_currency, cost_converted, cost_converted_currency, warranty_end, location, location_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [item_name, category || null, category_id || null, serial_no, supplier || null, supplier_id || null, purchase_date, cost, cost_currency, cost_converted, cost_converted_currency, warranty_end, location || null, location_id || null],
    (err, result) => {
      if (err) {
        console.error('DB error (create asset):', err);
        return res.status(500).json({ message: 'DB error', error: err });
      }
      res.json({ asset_id: result.insertId, status: 'Active' });
    }
  );
});

// Attach documents
router.post('/:id/documents', upload.single('file'), (req, res) => {
  const { id } = req.params;
  const file = req.file;
  if (!file) return res.status(400).json({ message: 'No file uploaded' });
  db.query(
    'INSERT INTO asset_documents (asset_id, filename, type, hash) VALUES (?, ?, ?, ?)',
    [id, file.originalname, file.mimetype, file.filename],
    (err) => {
      if (err) {
        console.error('DB error (attach document):', err);
        return res.status(500).json({ message: 'DB error', error: err });
      }
      res.json({ message: 'Document attached' });
    }
  );
});

// Assign owner/custodian
router.post('/:id/custodian', (req, res) => {
  const { id } = req.params;
  const { user_id } = req.body;
  db.query(
    'INSERT INTO asset_assignments (asset_id, user_id) VALUES (?, ?)',
    [id, user_id],
    (err) => {
      if (err) {
        console.error('DB error (assign custodian):', err);
        return res.status(500).json({ message: 'DB error', error: err });
      }
      res.json({ message: 'Custodian assigned' });
    }
  );
});

// List/filter assets
router.get('/', (req, res) => {
  const { status, location, category } = req.query;
  let sql = 'SELECT * FROM assets WHERE 1=1';
  const params = [];
  if (status) { sql += ' AND status=?'; params.push(status); }
  if (location) { sql += ' AND location_id=?'; params.push(location); }
  if (category) { sql += ' AND category_id=?'; params.push(category); }
  db.query(sql, params, (err, results) => {
    if (err) return res.status(500).json({ message: 'DB error', error: err });
    res.json(results);
  });
});

// Get asset profile
router.get('/:id', (req, res) => {
  const { id } = req.params;
  db.query(
    `SELECT a.*, c.name as category, l.name as location, s.name as supplier
     FROM assets a
     LEFT JOIN asset_categories c ON a.category_id = c.id
     LEFT JOIN asset_locations l ON a.location_id = l.id
     LEFT JOIN asset_suppliers s ON a.supplier_id = s.id
     WHERE a.id = ?`,
    [id],
    (err, results) => {
      if (err) return res.status(500).json({ message: 'DB error', error: err });
      if (!results.length) return res.status(404).json({ message: 'Asset not found' });
      res.json(results[0]);
    }
  );
});

module.exports = router;

// Excel upload for bulk asset creation
const express = require('express');
const router = express.Router();
const multer = require('multer');
const xlsx = require('xlsx');
const db = require('./db');
const upload = multer({ dest: 'uploads/' });

// POST /api/assets/upload-excel
router.post('/upload-excel', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
  try {
    const workbook = xlsx.readFile(req.file.path);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = xlsx.utils.sheet_to_json(sheet);
    const values = rows.map(row => [
      row.item_name,
      row.category_id,
      row.serial_no,
      row.supplier_id,
      row.purchase_date,
      row.cost,
      row.warranty_end,
      row.location_id
    ]);
    db.query(
      'INSERT INTO assets (item_name, category_id, serial_no, supplier_id, purchase_date, cost, warranty_end, location_id) VALUES ?',[values],
      (err, result) => {
        if (err) return res.status(500).json({ message: 'DB error', error: err });
        res.json({ message: 'Assets uploaded', count: result.affectedRows });
      }
    );
  } catch (e) {
    res.status(500).json({ message: 'Failed to process file', error: e });
  }
});

module.exports = router;

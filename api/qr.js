// QR Code Center API endpoints
const express = require('express');
const router = express.Router();
const db = require('./db');
const QRCode = require('qrcode');
const archiver = require('archiver');
const fs = require('fs');
const path = require('path');

// Generate QR for asset
router.post('/assets/:id/generate', async (req, res) => {
  const { id } = req.params;
  const qrData = `asset:${id}`;
  const filePath = `qrcodes/asset_${id}.png`;
  try {
    await QRCode.toFile(filePath, qrData, { width: 300 });
    db.query('INSERT INTO asset_qr_codes (asset_id, file_path, hash) VALUES (?, ?, ?)', [id, filePath, qrData], (err) => {
      if (err) return res.status(500).json({ message: 'DB error', error: err });
      res.json({ file_path: filePath });
    });
  } catch (e) {
    res.status(500).json({ message: 'QR generation failed', error: e });
  }
});

// Bulk generate QR codes
router.post('/assets/bulk', async (req, res) => {
  const { asset_ids } = req.body;
  if (!Array.isArray(asset_ids)) return res.status(400).json({ message: 'asset_ids required' });
  const zipPath = `qrcodes/bulk_qr_${Date.now()}.zip`;
  const output = fs.createWriteStream(zipPath);
  const archive = archiver('zip');
  archive.pipe(output);
  try {
    for (const id of asset_ids) {
      const qrData = `asset:${id}`;
      const filePath = `qrcodes/asset_${id}.png`;
      await QRCode.toFile(filePath, qrData, { width: 300 });
      archive.file(filePath, { name: `asset_${id}.png` });
      db.query('INSERT IGNORE INTO asset_qr_codes (asset_id, file_path, hash) VALUES (?, ?, ?)', [id, filePath, qrData]);
    }
    await archive.finalize();
    output.on('close', () => {
      res.download(zipPath, () => fs.unlinkSync(zipPath));
    });
  } catch (e) {
    res.status(500).json({ message: 'Bulk QR generation failed', error: e });
  }
});

// Print labels (PDF not implemented, just returns PNGs for now)
router.get('/labels', (req, res) => {
  // For demo, just list all PNGs in qrcodes/
  fs.readdir('qrcodes', (err, files) => {
    if (err) return res.status(500).json({ message: 'Error reading QR codes' });
    const pngs = files.filter(f => f.endsWith('.png')).map(f => path.join('qrcodes', f));
    res.json({ files: pngs });
  });
});

// Scan QR
router.post('/scan', (req, res) => {
  const { qr_payload, geo_location, device_id } = req.body;
  db.query('SELECT * FROM asset_qr_codes WHERE hash=?', [qr_payload], (err, qrRows) => {
    if (err) return res.status(500).json({ message: 'DB error', error: err });
    if (!qrRows.length) return res.status(404).json({ message: 'QR not found' });
    const asset_id = qrRows[0].asset_id;
    db.query('SELECT * FROM assets WHERE id=?', [asset_id], (err2, assetRows) => {
      if (err2) return res.status(500).json({ message: 'DB error', error: err2 });
      // Log scan
      db.query('INSERT INTO qr_scans (qr_id, asset_id, geo_location, device_id, payload) VALUES (?, ?, ?, ?, ?)', [qrRows[0].qr_id, asset_id, geo_location, device_id, qr_payload]);
      res.json({ asset: assetRows[0] });
    });
  });
});

// Verify QR integrity (simple hash check)
router.post('/verify', (req, res) => {
  const { qr_payload } = req.body;
  db.query('SELECT * FROM asset_qr_codes WHERE hash=?', [qr_payload], (err, rows) => {
    if (err) return res.status(500).json({ message: 'DB error', error: err });
    res.json({ valid: !!rows.length });
  });
});

// Sync offline scans
router.post('/scans/sync', (req, res) => {
  const { scans } = req.body; // [{qr_id, asset_id, geo_location, device_id, payload}]
  if (!Array.isArray(scans)) return res.status(400).json({ message: 'scans array required' });
  let count = 0;
  for (const scan of scans) {
    db.query('INSERT INTO qr_scans (qr_id, asset_id, geo_location, device_id, payload) VALUES (?, ?, ?, ?, ?)', [scan.qr_id, scan.asset_id, scan.geo_location, scan.device_id, scan.payload]);
    count++;
  }
  res.json({ synced: count });
});

module.exports = router;

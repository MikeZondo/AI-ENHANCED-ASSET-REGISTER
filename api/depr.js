// Express router for Depreciation endpoints
const express = require('express');
const router = express.Router();
const db = require('./db');

// Set depreciation policy
router.post('/assets/:id/policy', async (req, res) => {
  const { method, useful_life, residual_value, start_date } = req.body;
  const { id } = req.params;
  try {
    await db.query(
      'INSERT INTO depr_policies (asset_id, method, useful_life, residual_value, start_date) VALUES (?, ?, ?, ?, ?)',
      [id, method, useful_life, residual_value, start_date]
    );
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Preview depreciation schedule
router.post('/assets/:id/preview', async (req, res) => {
  const { method, useful_life, residual_value, start_date, amount } = req.body;
  // Calculate schedule (straight-line or declining balance)
  try {
    const schedule = [];
    let nbv = amount;
    let accum = 0;
    let expense = 0;
    let year = new Date(start_date).getFullYear();
    for (let i = 0; i < useful_life; i++) {
      if (method === 'SLM') {
        expense = ((amount - residual_value) / useful_life);
      } else if (method === 'DB') {
        expense = (nbv * (1 - Math.pow(residual_value/amount, 1/useful_life)));
      }
      accum += expense;
      nbv -= expense;
      schedule.push({ period: `${year + i}-12`, expense, accum, nbv: Math.max(nbv, residual_value) });
    }
    res.json({ schedule });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Run period close (post depreciation journal)
router.post('/run', async (req, res) => {
  const { period } = req.query;
  try {
    // For each asset with a policy, calculate and write depr_journal for the period
    // (Pseudo: fetch all, calculate, insert)
    // ...implementation needed...
    res.json({ success: true, message: 'Period close simulated (implement logic)' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Recalc after revaluation/transfer
router.post('/assets/:id/recalc', async (req, res) => {
  // ...recalculate depreciation schedule after revaluation/transfer...
  res.json({ success: true, message: 'Recalc simulated (implement logic)' });
});

// Export depreciation reports
router.get('/reports', async (req, res) => {
  const { period, format } = req.query;
  // ...fetch and export as xlsx/csv...
  res.json({ success: true, message: 'Export simulated (implement logic)' });
});

module.exports = router;

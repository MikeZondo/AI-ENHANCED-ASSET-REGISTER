// Express router for Finance & Valuation endpoints
const express = require('express');
const router = express.Router();
const db = require('./db');

// Record acquisition cost
router.post('/assets/:id/acquisition', async (req, res) => {
  const { amount, currency, fx_rate, taxes, date } = req.body;
  const { id } = req.params;
  try {
    await db.query(
      'INSERT INTO asset_costs (asset_id, amount, currency, fx_rate, taxes, cost_type, date) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [id, amount, currency, fx_rate, taxes, 'acquisition', date || new Date()]
    );
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Post capex/opex transaction
router.post('/assets/:id/transactions', async (req, res) => {
  const { tx_type, amount, currency, fx_rate, date, description } = req.body;
  const { id } = req.params;
  try {
    await db.query(
      'INSERT INTO asset_financial_tx (asset_id, tx_type, amount, currency, fx_rate, date, description) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [id, tx_type, amount, currency, fx_rate, date || new Date(), description]
    );
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Revalue asset / impairment test
router.post('/assets/:id/revaluation', async (req, res) => {
  const { new_value, revaluation_date, reason } = req.body;
  const { id } = req.params;
  try {
    await db.query(
      'INSERT INTO asset_revaluations (asset_id, revaluation_date, new_value, reason) VALUES (?, ?, ?, ?)',
      [id, revaluation_date || new Date(), new_value, reason]
    );
    res.json({ success: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Calculate book value (as of date)
router.get('/assets/:id/bookvalue', async (req, res) => {
  const { id } = req.params;
  const { as_of } = req.query;
  try {
    // Get acquisition cost, revaluations, depreciation to date
    const [costs] = await db.query('SELECT SUM(amount) as total FROM asset_costs WHERE asset_id=?', [id]);
    const [revals] = await db.query('SELECT SUM(new_value) as reval FROM asset_revaluations WHERE asset_id=?', [id]);
    const [depr] = await db.query('SELECT SUM(expense) as depr FROM depr_journal WHERE asset_id=? AND period <= ?', [id, (as_of || new Date()).toISOString().slice(0,7)]);
    const book_value = (costs[0]?.total || 0) + (revals[0]?.reval || 0) - (depr[0]?.depr || 0);
    res.json({ book_value });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;

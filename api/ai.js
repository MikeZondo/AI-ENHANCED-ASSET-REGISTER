const express = require('express');
const router = express.Router();
const db = require('./db');
// Get all assets for selection
router.get('/assets', (req, res) => {
  db.query('SELECT id, item_name, purchase_date, cost, depreciation FROM assets', (err, results) => {
    if (err) return res.status(500).json({ message: 'DB error', error: err });
    res.json(results);
  });
});

// Get AI insights for a selected asset
router.get('/insights/:id', (req, res) => {
  const assetId = req.params.id;
  db.query('SELECT * FROM assets WHERE id = ?', [assetId], (err, results) => {
    if (err) return res.status(500).json({ message: 'DB error', error: err });
    if (!results.length) return res.status(404).json({ message: 'Asset not found' });
    const asset = results[0];
    // Predictive maintenance logic (simple example)
    const yearsOld = asset.purchase_date ? (new Date().getFullYear() - new Date(asset.purchase_date).getFullYear()) : 0;
    let maintenanceRisk = 'Low';
    if (yearsOld > 3 || asset.depreciation > 0.7 * asset.cost) maintenanceRisk = 'High';
    else if (yearsOld > 1) maintenanceRisk = 'Medium';
    // Trend analysis placeholder (can be expanded)
    const trend = yearsOld > 2 ? 'Declining usage' : 'Stable';
    res.json({
      assetId: asset.id,
      assetName: asset.item_name,
      yearsOld,
      maintenanceRisk,
      depreciation: asset.depreciation,
      cost: asset.cost,
      trend,
      purchaseDate: asset.purchase_date
    });
  });
});

// New endpoint for AI-powered insights
router.get('/insights', (req, res) => {
  // Mock data for AI insights
  const insights = [
    {
      assetId: 1,
      assetName: 'Asset A',
      maintenanceRisk: 'High',
      trend: 'Declining usage',
      prediction: 'Replace within 6 months'
    },
    {
      assetId: 2,
      assetName: 'Asset B',
      maintenanceRisk: 'Medium',
      trend: 'Stable',
      prediction: 'Monitor performance'
    }
  ];
  res.json(insights);
});

// Intelligent asset classification
router.post('/classify', (req, res) => {
  // Input: fields (name, specs, category hints, supplier)
  res.json({ predicted_category: 'Machinery', confidence: 0.92 });
});

// Predictive maintenance risk
router.get('/assets/:id/risk', (req, res) => {
  // Uses: usage & maintenance history
  res.json({ risk_score: 0.18, risk_level: 'Low' });
});

// Recommend service schedule
router.post('/maintenance/recommend', (req, res) => {
  res.json({ interval_months: 6, parts_needed: ['Filter', 'Belt'] });
});

// Recommend depreciation method
router.post('/depr/recommend', (req, res) => {
  res.json({ method: 'SLM', useful_life: 5, rationale: 'Stable usage pattern, low obsolescence risk.' });
});

// Recommend disposal timing
router.get('/assets/:id/disposal-timing', (req, res) => {
  res.json({ recommendation: 'keep', roi_estimate: 0.85 });
});

// Anomaly detection
router.post('/anomalies', (req, res) => {
  res.json({ anomalies: [{ type: 'location_mismatch', asset_id: 12 }] });
});


// Forecast budget
router.get('/forecast', (req, res) => {
  res.json({ horizon: req.query.horizon || '12m', projected_spend: 12000, details: [
    { month: '2025-09', spend: 1000 },
    { month: '2025-10', spend: 1100 }
  ] });
});

module.exports = router;

module.exports = router;

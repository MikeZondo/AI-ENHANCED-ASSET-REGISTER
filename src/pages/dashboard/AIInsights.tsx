
import React, { useEffect, useState } from 'react';

const AIInsights = () => {
  const [assets, setAssets] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [insight, setInsight] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/ai/assets')
      .then(res => res.json())
      .then(setAssets);
  }, []);

  const fetchInsight = async (id) => {
    setLoading(true);
    setInsight(null);
    const res = await fetch(`/api/ai/insights/${id}`);
    const data = await res.json();
    setInsight(data);
    setLoading(false);
  };

  return (
    <div className="p-8 space-y-8">
      <h1 className="text-3xl font-bold mb-4">AI Insights</h1>
      <section>
        <h2 className="text-2xl font-semibold mb-4">Select Asset for Insights</h2>
        <select className="p-2 border rounded" value={selectedId} onChange={e => { setSelectedId(e.target.value); fetchInsight(e.target.value); }}>
          <option value="">-- Select Asset --</option>
          {assets.map(a => (
            <option key={a.id} value={a.id}>{a.item_name} (ID: {a.id})</option>
          ))}
        </select>
      </section>
      {loading && <div>Loading insights...</div>}
      {insight && (
        <section className="mt-8">
          <div className="border-l-4 border-yellow-500 bg-white p-6 rounded shadow">
            <h3 className="text-xl font-bold mb-2">{insight.assetName}</h3>
            <p><strong>Purchase Date:</strong> {insight.purchaseDate}</p>
            <p><strong>Years Old:</strong> {insight.yearsOld}</p>
            <p><strong>Depreciation:</strong> {insight.depreciation}</p>
            <p><strong>Cost:</strong> {insight.cost}</p>
            <p><strong>Maintenance Risk:</strong> {insight.maintenanceRisk}</p>
            <p><strong>Trend:</strong> {insight.trend}</p>
          </div>
        </section>
      )}
    </div>
  );
};

export default AIInsights;

import React, { useEffect, useState } from 'react';
import { listAssets } from '@/lib/assetsApi';
import { Asset } from '@/types/asset';

const AssetOverviewDashboard = () => {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchAssets() {
      setLoading(true);
      setError('');
      try {
        const data = await listAssets();
        // Map backend fields to frontend Asset type
        console.log('Fetched asset data:', data);
        const mapped = data.map((a: any) => ({
          id: a.id,
          name: a.item_name || a.name || '',
          category: a.category || '',
          serialNumber: a.serial_no || a.serialNumber || '',
          purchaseDate: a.purchase_date || a.purchaseDate || '',
          cost: a.cost,
          cost_currency: a.cost_currency,
          cost_converted: a.cost_converted,
          cost_converted_currency: a.cost_converted_currency,
          depreciation: a.depreciation || 0,
          department: a.department || '',
          status: a.status || '',
          condition: a.condition || '',
          notes: a.notes || '',
        }));
        setAssets(mapped);
      } catch (e) {
        setError('Failed to load assets');
      } finally {
        setLoading(false);
      }
    }
    fetchAssets();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Asset Overview Dashboard</h1>
      <p className="mb-4 text-gray-700">View all assets with full details, depreciation, and value in USD and converted currency.</p>
      {loading && <div>Loading assets...</div>}
      {error && <div className="text-red-600">{error}</div>}
      {!loading && !error ? (
        <div className="overflow-x-auto">
          <table className="min-w-full text-xs border">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Category</th>
                <th>Status</th>
                <th>Location</th>
                <th>Department</th>
                <th>Value (USD)</th>
                <th>Value (Converted)</th>
                <th>Depreciation</th>
                <th>NBV (USD)</th>
                <th>Condition</th>
                <th>Condition Bar</th>
                <th>Serial No</th>
                <th>Purchase Date</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {assets.map(asset => (
                <tr key={asset.id}>
                  <td>{asset.id}</td>
                  <td>{asset.name}</td>
                  <td>{asset.category}</td>
                  <td>{asset.status}</td>
                  <td>{asset.location}</td>
                  <td>{asset.department}</td>
                  <td>{asset.cost} {asset.cost_currency}</td>
                  <td>{asset.cost_converted ? `${asset.cost_converted} ${asset.cost_converted_currency}` : '-'}</td>
                  <td>{asset.depreciation}</td>
                  <td>{typeof asset.cost === 'number' && typeof asset.depreciation === 'number' ? (asset.cost as number - asset.depreciation as number).toFixed(2) : '-'}</td>
                  <td>{asset.condition}</td>
                  <td>
                    <div style={{width: '100px', background: '#eee', borderRadius: '4px'}}>
                      <div style={{
                        width: `${Math.max(0, Math.min(100, 100 * (1 - (Number(asset.depreciation) / Number(asset.cost || 1)))))}%`,
                        background: '#4ade80',
                        height: '10px',
                        borderRadius: '4px'
                      }} />
                    </div>
                  </td>
                  <td>{asset.serialNumber}</td>
                  <td>{asset.purchaseDate}</td>
                  <td>{asset.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
};

export default AssetOverviewDashboard;

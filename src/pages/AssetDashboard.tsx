import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { listAssets } from '@/lib/assetsApi';
import { Asset } from '@/types/asset';

const AssetDashboard = () => {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchAssets() {
      setLoading(true);
      setError('');
      try {
        const data = await listAssets();
        setAssets(data);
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
      <button
        className="mb-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        onClick={() => navigate('/')}
      >
        Home
      </button>
      <h1 className="text-3xl font-bold mb-4">Asset Management Dashboard</h1>
      <p className="mb-4 text-gray-700">Real-time insights and comprehensive asset tracking.</p>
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
                <th>Value</th>
                <th>Condition</th>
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
                  <td>{asset.currentValue}</td>
                  <td>{asset.condition}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
};

export default AssetDashboard;

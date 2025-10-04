import React, { useState } from 'react';
import { generateQrForAsset, bulkGenerateQr, printLabels, scanQr, verifyQr } from '@/lib/qrApi';

const QRCodeCenter = () => {
  const [assetId, setAssetId] = useState('');
  const [qrResult, setQrResult] = useState<any>(null);
  const [scanPayload, setScanPayload] = useState('');
  const [scanResult, setScanResult] = useState<any>(null);
  const [verifyPayload, setVerifyPayload] = useState('');
  const [verifyResult, setVerifyResult] = useState<any>(null);
  const [bulkIds, setBulkIds] = useState('');
  const [bulkLoading, setBulkLoading] = useState(false);
  const [labels, setLabels] = useState<any[]>([]);
  const [labelsLoading, setLabelsLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleGenerateQr() {
    setError('');
    setQrResult(null);
    try {
      const data = await generateQrForAsset(Number(assetId));
      setQrResult(data);
    } catch (e) {
      setError('Failed to generate QR');
    }
  }

  async function handleBulkGenerate() {
    setError('');
    setBulkLoading(true);
    try {
      const ids = bulkIds.split(',').map(id => Number(id.trim())).filter(Boolean);
      const blob = await bulkGenerateQr(ids);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'bulk_qr.zip';
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (e) {
      setError('Bulk QR generation failed');
    } finally {
      setBulkLoading(false);
    }
  }

  async function handlePrintLabels() {
    setLabelsLoading(true);
    try {
      const data = await printLabels();
      setLabels(data.files);
    } catch (e) {
      setError('Failed to get labels');
    } finally {
      setLabelsLoading(false);
    }
  }

  async function handleScanQr() {
    setScanResult(null);
    try {
      const data = await scanQr(scanPayload);
      setScanResult(data);
    } catch (e) {
      setScanResult({ error: 'Scan failed' });
    }
  }

  async function handleVerifyQr() {
    setVerifyResult(null);
    try {
      const data = await verifyQr(verifyPayload);
      setVerifyResult(data);
    } catch (e) {
      setVerifyResult({ error: 'Verification failed' });
    }
  }

  return (
    <div className="p-8 space-y-8">
      <h1 className="text-3xl font-bold mb-4">QR Code Center</h1>
      {error && <div className="text-red-500 mb-2">{error}</div>}

      {/* Generate QR for Asset */}
      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="font-bold mb-2">Generate QR for Asset</h2>
        <input type="number" placeholder="Asset ID" value={assetId} onChange={e => setAssetId(e.target.value)} className="border p-2 rounded mr-2" />
        <button onClick={handleGenerateQr} className="bg-blue-600 text-white px-4 py-2 rounded">Generate</button>
        {qrResult && <div className="mt-2">QR generated: <span className="text-green-700">{qrResult.file_path}</span></div>}
      </div>

      {/* Bulk Generate QR */}
      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="font-bold mb-2">Bulk Generate QR Codes</h2>
        <input type="text" placeholder="Asset IDs (comma separated)" value={bulkIds} onChange={e => setBulkIds(e.target.value)} className="border p-2 rounded mr-2" />
        <button onClick={handleBulkGenerate} className="bg-blue-600 text-white px-4 py-2 rounded" disabled={bulkLoading}>{bulkLoading ? 'Processing...' : 'Bulk Generate'}</button>
      </div>

      {/* Print/Export Labels */}
      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="font-bold mb-2">Print/Export QR Labels</h2>
        <button onClick={handlePrintLabels} className="bg-blue-600 text-white px-4 py-2 rounded mb-2">Get Label Files</button>
        {labelsLoading && <div>Loading...</div>}
        {labels.length > 0 && (
          <ul className="mt-2 space-y-1">
            {labels.map((file, idx) => (
              <li key={idx}><a href={`/${file}`} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">{file}</a></li>
            ))}
          </ul>
        )}
      </div>

      {/* Scan QR */}
      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="font-bold mb-2">Scan QR Code</h2>
        <input type="text" placeholder="QR Payload" value={scanPayload} onChange={e => setScanPayload(e.target.value)} className="border p-2 rounded mr-2" />
        <button onClick={handleScanQr} className="bg-blue-600 text-white px-4 py-2 rounded">Scan</button>
        {scanResult && (
          <div className="mt-2">
            {scanResult.error ? <span className="text-red-500">{scanResult.error}</span> : <pre className="bg-gray-100 p-2 rounded text-xs">{JSON.stringify(scanResult, null, 2)}</pre>}
          </div>
        )}
      </div>

      {/* Verify QR */}
      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="font-bold mb-2">Verify QR Integrity</h2>
        <input type="text" placeholder="QR Payload" value={verifyPayload} onChange={e => setVerifyPayload(e.target.value)} className="border p-2 rounded mr-2" />
        <button onClick={handleVerifyQr} className="bg-blue-600 text-white px-4 py-2 rounded">Verify</button>
        {verifyResult && (
          <div className="mt-2">
            {verifyResult.error ? <span className="text-red-500">{verifyResult.error}</span> : <span className={verifyResult.valid ? 'text-green-700' : 'text-red-500'}>{verifyResult.valid ? 'Valid QR' : 'Invalid QR'}</span>}
          </div>
        )}
      </div>
    </div>
  );
};

export default QRCodeCenter;

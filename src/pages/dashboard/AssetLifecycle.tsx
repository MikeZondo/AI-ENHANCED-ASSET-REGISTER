

import React, { useEffect, useState } from 'react';
import {
  createAsset,
  listAssets,
  requestDisposal,
  listDisposalRequests,
  approveDisposalRequest,
  recordDisposal,
  listDisposals
} from '@/lib/assetsApi';

const initialForm = {
  item_name: '',
  category: '',
  serial_no: '',
  supplier: '',
  purchase_date: '',
  cost: '',
  currency: 'USD',
  warranty_end: '',
  location: '',
};

const AssetLifecycle = () => {
  const [form, setForm] = useState(initialForm);
  const [exchangeRate, setExchangeRate] = useState(1);
  const [targetCurrency, setTargetCurrency] = useState('USD');
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(false);
  // Disposal state
  const [disposalRequests, setDisposalRequests] = useState([]);
  const [disposals, setDisposals] = useState([]);
  const [disposalForm, setDisposalForm] = useState({ asset_id: '', method: '', reason: '', est_value: '' });
  const [disposalMsg, setDisposalMsg] = useState('');
  const [recordForm, setRecordForm] = useState({ request_id: '', date: '', proceeds: '', buyer: '', documents: '' });
  const [recordMsg, setRecordMsg] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadMsg, setUploadMsg] = useState('');

  useEffect(() => {
    fetchAssets();
    fetchDisposalRequests();
    fetchDisposals();
  }, []);

  async function fetchDisposalRequests() {
    try {
      const data = await listDisposalRequests();
      setDisposalRequests(data);
    } catch {}
  }

  async function fetchDisposals() {
    try {
      const data = await listDisposals();
      setDisposals(data);
    } catch {}
  }
  // Disposal request handlers
  async function handleDisposalRequest(e: React.FormEvent) {
    e.preventDefault();
    setDisposalMsg('');
    try {
      await requestDisposal(disposalForm);
      setDisposalMsg('Disposal request submitted');
      setDisposalForm({ asset_id: '', method: '', reason: '', est_value: '' });
      fetchDisposalRequests();
    } catch {
      setDisposalMsg('Failed to submit request');
    }
  }

  async function handleApproveRequest(id: number, status: string) {
    await approveDisposalRequest(id, status);
    fetchDisposalRequests();
  }

  // Record disposal
  async function handleRecordDisposal(e: React.FormEvent) {
    e.preventDefault();
    setRecordMsg('');
    try {
      await recordDisposal(recordForm);
      setRecordMsg('Disposal recorded');
      setRecordForm({ request_id: '', date: '', proceeds: '', buyer: '', documents: '' });
      fetchDisposals();
    } catch {
      setRecordMsg('Failed to record disposal');
    }
  }

  async function fetchAssets() {
    setLoading(true);
    try {
      const data = await listAssets();
      setAssets(data);
    } catch (e) {
      setError('Failed to load assets');
    } finally {
      setLoading(false);
    }
  }

  async function handleExcelUpload(e: React.ChangeEvent<HTMLInputElement>) {
    setUploadMsg('');
    if (!e.target.files || !e.target.files[0]) return;
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append('file', file);
    setUploading(true);
    try {
      const res = await fetch('/api/assets/upload-excel', {
        method: 'POST',
        body: formData
      });
      if (!res.ok) throw new Error('Upload failed');
      const data = await res.json();
      setUploadMsg(`Uploaded: ${data.count} assets`);
      fetchAssets();
    } catch (e) {
      setUploadMsg('Failed to upload');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      // Send all cost fields for multi-currency
      const { item_name, category, serial_no, supplier, purchase_date, cost, warranty_end, location, currency } = form;
      let cost_converted = '';
      let cost_converted_currency = '';
      if (currency !== targetCurrency && exchangeRate > 0 && cost) {
        cost_converted = (Number(cost) * exchangeRate).toFixed(2);
        cost_converted_currency = targetCurrency;
      }
      const payload = {
        item_name,
        category,
        serial_no,
        supplier,
        purchase_date,
        cost,
        cost_currency: currency,
        cost_converted: cost_converted || null,
        cost_converted_currency: cost_converted_currency || null,
        warranty_end,
        location
      };
      await createAsset(payload);
      setSuccess('Asset created!');
      setForm(initialForm);
      fetchAssets();
    } catch (e: any) {
      if (e instanceof Error && e.message) {
        // Try to parse backend error if present
        try {
          const errObj = JSON.parse(e.message);
          if (errObj && errObj.message) setError(errObj.message + (errObj.error ? ': ' + errObj.error : ''));
          else setError(e.message);
        } catch {
          setError(e.message);
        }
      } else {
        setError('Failed to create asset');
      }
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Asset Lifecycle Management</h1>
      <form onSubmit={handleSubmit} className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-6 rounded shadow">
        {/* Excel Upload */}
        <div className="mb-6">
          <label className="block font-semibold mb-1">Bulk Upload (Excel):</label>
          <input type="file" accept=".xls,.xlsx" onChange={handleExcelUpload} className="border p-2 rounded" disabled={uploading} />
          {uploading && <span className="ml-2 text-blue-600">Uploading...</span>}
          {uploadMsg && <div className="text-green-600 mt-1">{uploadMsg}</div>}
        </div>

        <div className="flex flex-col">
          <label className="font-semibold mb-1">Asset Name</label>
          <input name="item_name" value={form.item_name} onChange={handleChange} placeholder="e.g. Laptop, Printer" className="border p-2 rounded" required />
        </div>
        <div className="flex flex-col">
          <label className="font-semibold mb-1">Category <span className="text-xs text-gray-500">(e.g. Electronics, Furniture)</span></label>
          <input name="category" value={form.category} onChange={handleChange} placeholder="e.g. Electronics" className="border p-2 rounded" />
        </div>
        <div className="flex flex-col">
          <label className="font-semibold mb-1">Serial Number</label>
          <input name="serial_no" value={form.serial_no} onChange={handleChange} placeholder="e.g. SN123456" className="border p-2 rounded" />
        </div>
        <div className="flex flex-col">
          <label className="font-semibold mb-1">Supplier <span className="text-xs text-gray-500">(e.g. Dell, HP, Local Vendor)</span></label>
          <input name="supplier" value={form.supplier} onChange={handleChange} placeholder="e.g. Dell" className="border p-2 rounded" />
        </div>
        <div className="flex flex-col">
          <label className="font-semibold mb-1">Purchase Date <span className="text-xs text-gray-500">(date asset was bought)</span></label>
          <input name="purchase_date" value={form.purchase_date} onChange={handleChange} type="date" className="border p-2 rounded" />
        </div>
        <div className="flex flex-col">
          <label className="font-semibold mb-1">Cost</label>
          <div className="flex gap-2 items-center">
            <input name="cost" value={form.cost} onChange={handleChange} placeholder="e.g. 1000" type="number" className="border p-2 rounded w-32" />
            <select name="currency" value={form.currency} onChange={e => setForm(f => ({ ...f, currency: e.target.value }))} className="border p-2 rounded">
              <option value="USD">USD</option>
              <option value="Rand">Rand</option>
              <option value="ZiG">ZiG</option>
            </select>
          </div>
        </div>
        <div className="flex flex-col">
          <label className="font-semibold mb-1">Convert Cost To</label>
          <div className="flex gap-2 items-center">
            <select value={targetCurrency} onChange={e => setTargetCurrency(e.target.value)} className="border p-2 rounded">
              <option value="USD">USD</option>
              <option value="Rand">Rand</option>
              <option value="ZiG">ZiG</option>
            </select>
            <input type="number" min="0" step="0.0001" value={exchangeRate} onChange={e => setExchangeRate(Number(e.target.value))} className="border p-2 rounded w-24" placeholder="Rate" />
            <span className="text-gray-600">{form.cost && form.currency !== targetCurrency && exchangeRate > 0 ? `= ${(Number(form.cost) * exchangeRate).toFixed(2)} ${targetCurrency}` : ''}</span>
          </div>
        </div>
        <div className="flex flex-col">
          <label className="font-semibold mb-1">Warranty End Date <span className="text-xs text-gray-500">(if applicable)</span></label>
          <input name="warranty_end" value={form.warranty_end} onChange={handleChange} type="date" className="border p-2 rounded" />
        </div>
        <div className="flex flex-col">
          <label className="font-semibold mb-1">Location <span className="text-xs text-gray-500">(e.g. HQ, Warehouse, Office 2)</span></label>
          <input name="location" value={form.location} onChange={handleChange} placeholder="e.g. HQ" className="border p-2 rounded" />
        </div>
        <button type="submit" className="col-span-1 md:col-span-2 bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Add Asset</button>
        {error && <div className="col-span-2 text-red-500">{error}</div>}
        {success && <div className="col-span-2 text-green-600">{success}</div>}
      </form>
      <h2 className="text-xl font-bold mb-2">Assets</h2>
      {loading ? <div>Loading...</div> : (
        <table className="w-full bg-white rounded shadow">
          <thead>
            <tr>
              <th className="p-2">Name</th>
              <th className="p-2">Category</th>
              <th className="p-2">Serial No</th>
              <th className="p-2">Supplier</th>
              <th className="p-2">Purchase Date</th>
              <th className="p-2">Cost</th>
              <th className="p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {assets.map((a: any) => (
              <tr key={a.id}>
                <td className="p-2">{a.item_name}</td>
                <td className="p-2">{a.category_id}</td>
                <td className="p-2">{a.serial_no}</td>
                <td className="p-2">{a.supplier_id}</td>
                <td className="p-2">{a.purchase_date}</td>
                <td className="p-2">{a.cost}</td>
                <td className="p-2">{a.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {/* Disposal Section */}
      <div className="mt-12">
        <h2 className="text-xl font-bold mb-2">Disposal Requests</h2>
        <form onSubmit={handleDisposalRequest} className="mb-4 flex flex-wrap gap-2 items-end">
          <select name="asset_id" value={disposalForm.asset_id} onChange={e => setDisposalForm(f => ({ ...f, asset_id: e.target.value }))} className="border p-2 rounded" required>
            <option value="">Select Asset</option>
            {assets.map((a: any) => <option key={a.id} value={a.id}>{a.item_name}</option>)}
          </select>
          <input name="method" value={disposalForm.method} onChange={e => setDisposalForm(f => ({ ...f, method: e.target.value }))} placeholder="Method" className="border p-2 rounded" required />
          <input name="reason" value={disposalForm.reason} onChange={e => setDisposalForm(f => ({ ...f, reason: e.target.value }))} placeholder="Reason" className="border p-2 rounded" required />
          <input name="est_value" value={disposalForm.est_value} onChange={e => setDisposalForm(f => ({ ...f, est_value: e.target.value }))} placeholder="Est. Value" className="border p-2 rounded" type="number" required />
          <button type="submit" className="bg-black text-white px-4 py-2 rounded">Request Disposal</button>
          {disposalMsg && <span className="ml-2 text-green-600">{disposalMsg}</span>}
        </form>
        <table className="w-full bg-white rounded shadow mb-8">
          <thead>
            <tr>
              <th className="p-2">Asset</th>
              <th className="p-2">Method</th>
              <th className="p-2">Reason</th>
              <th className="p-2">Est. Value</th>
              <th className="p-2">Status</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {disposalRequests.map((r: any) => (
              <tr key={r.id}>
                <td className="p-2">{r.item_name}</td>
                <td className="p-2">{r.method}</td>
                <td className="p-2">{r.reason}</td>
                <td className="p-2">{r.est_value}</td>
                <td className="p-2">{r.status}</td>
                <td className="p-2">
                  {r.status === 'PENDING' && (
                    <>
                      <button className="bg-green-600 text-white px-2 py-1 rounded mr-2" onClick={() => handleApproveRequest(r.id, 'APPROVED')}>Approve</button>
                      <button className="bg-red-600 text-white px-2 py-1 rounded" onClick={() => handleApproveRequest(r.id, 'REJECTED')}>Reject</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2 className="text-xl font-bold mb-2">Record Disposal</h2>
        <form onSubmit={handleRecordDisposal} className="mb-4 flex flex-wrap gap-2 items-end">
          <select name="request_id" value={recordForm.request_id} onChange={e => setRecordForm(f => ({ ...f, request_id: e.target.value }))} className="border p-2 rounded" required>
            <option value="">Select Request</option>
            {disposalRequests.filter((r: any) => r.status === 'APPROVED').map((r: any) => <option key={r.id} value={r.id}>{r.item_name}</option>)}
          </select>
          <input name="date" value={recordForm.date} onChange={e => setRecordForm(f => ({ ...f, date: e.target.value }))} placeholder="Date" className="border p-2 rounded" type="date" required />
          <input name="proceeds" value={recordForm.proceeds} onChange={e => setRecordForm(f => ({ ...f, proceeds: e.target.value }))} placeholder="Proceeds" className="border p-2 rounded" type="number" required />
          <input name="buyer" value={recordForm.buyer} onChange={e => setRecordForm(f => ({ ...f, buyer: e.target.value }))} placeholder="Buyer" className="border p-2 rounded" required />
          <input name="documents" value={recordForm.documents} onChange={e => setRecordForm(f => ({ ...f, documents: e.target.value }))} placeholder="Documents" className="border p-2 rounded" />
          <button type="submit" className="bg-black text-white px-4 py-2 rounded">Record Disposal</button>
          {recordMsg && <span className="ml-2 text-green-600">{recordMsg}</span>}
        </form>
        <table className="w-full bg-white rounded shadow">
          <thead>
            <tr>
              <th className="p-2">Asset</th>
              <th className="p-2">Date</th>
              <th className="p-2">Proceeds</th>
              <th className="p-2">Buyer</th>
              <th className="p-2">Documents</th>
            </tr>
          </thead>
          <tbody>
            {disposals.map((d: any) => (
              <tr key={d.id}>
                <td className="p-2">{d.item_name}</td>
                <td className="p-2">{d.date}</td>
                <td className="p-2">{d.proceeds}</td>
                <td className="p-2">{d.buyer}</td>
                <td className="p-2">{d.documents}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AssetLifecycle;

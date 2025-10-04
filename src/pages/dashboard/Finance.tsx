import React, { useState } from 'react';
import {
  recordAcquisitionCost,
  postCapexOrOpex,
  revalueAsset,
  calculateBookValue
} from '@/lib/financeApi';
import {
  setDepreciationPolicy,
  previewDepreciation,
  runPeriodClose,
  recalcAfterRevaluation,
  exportDeprReports
} from '@/lib/deprApi';

const Finance = () => {
  // Finance states
  const [assetId, setAssetId] = useState('');
  const [acq, setAcq] = useState({ amount: '', currency: 'USD', fx_rate: '', taxes: '', date: '' });
  const [acqResult, setAcqResult] = useState<any>(null);
  const [tx, setTx] = useState({ tx_type: 'capex', amount: '', currency: 'USD', fx_rate: '', date: '', description: '' });
  const [txResult, setTxResult] = useState<any>(null);
  const [reval, setReval] = useState({ new_value: '', revaluation_date: '', reason: '' });
  const [revalResult, setRevalResult] = useState<any>(null);
  const [bookValue, setBookValue] = useState<any>(null);
  const [bookAsOf, setBookAsOf] = useState('');

  // Depreciation states
  const [policy, setPolicy] = useState({ method: 'SLM', useful_life: '', residual_value: '', start_date: '' });
  const [policyResult, setPolicyResult] = useState<any>(null);
  const [preview, setPreview] = useState<any>(null);
  const [previewAmount, setPreviewAmount] = useState('');
  const [period, setPeriod] = useState('');
  const [periodResult, setPeriodResult] = useState<any>(null);
  const [recalcResult, setRecalcResult] = useState<any>(null);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState('');

  // Handlers
  async function handleAcquisition() {
    setError(''); setAcqResult(null);
    try {
      const data = { ...acq, amount: Number(acq.amount), fx_rate: acq.fx_rate ? Number(acq.fx_rate) : undefined, taxes: acq.taxes ? Number(acq.taxes) : undefined };
      const res = await recordAcquisitionCost(Number(assetId), data);
      setAcqResult(res);
    } catch (e) { setError('Acquisition failed'); }
  }
  async function handleTx() {
    setError(''); setTxResult(null);
    try {
      const data = {
        ...tx,
        tx_type: tx.tx_type as 'capex' | 'opex',
        amount: Number(tx.amount),
        fx_rate: tx.fx_rate ? Number(tx.fx_rate) : undefined
      };
      const res = await postCapexOrOpex(Number(assetId), data);
      setTxResult(res);
    } catch (e) { setError('Transaction failed'); }
  }
  async function handleReval() {
    setError(''); setRevalResult(null);
    try {
      const data = { ...reval, new_value: Number(reval.new_value) };
      const res = await revalueAsset(Number(assetId), data);
      setRevalResult(res);
    } catch (e) { setError('Revaluation failed'); }
  }
  async function handleBookValue() {
    setError(''); setBookValue(null);
    try {
      const res = await calculateBookValue(Number(assetId), bookAsOf);
      setBookValue(res);
    } catch (e) { setError('Book value fetch failed'); }
  }
  async function handlePolicy() {
    setError(''); setPolicyResult(null);
    try {
      const data = {
        ...policy,
        method: policy.method as 'SLM' | 'DB',
        useful_life: Number(policy.useful_life),
        residual_value: Number(policy.residual_value)
      };
      const res = await setDepreciationPolicy(Number(assetId), data);
      setPolicyResult(res);
    } catch (e) { setError('Policy set failed'); }
  }
  async function handlePreview() {
    setError(''); setPreview(null);
    try {
      const data = {
        ...policy,
        method: policy.method as 'SLM' | 'DB',
        useful_life: Number(policy.useful_life),
        residual_value: Number(policy.residual_value),
        amount: Number(previewAmount)
      };
      const res = await previewDepreciation(Number(assetId), data);
      setPreview(res.schedule);
    } catch (e) { setError('Preview failed'); }
  }
  async function handlePeriodClose() {
    setError(''); setPeriodResult(null);
    try {
      const res = await runPeriodClose(period);
      setPeriodResult(res);
    } catch (e) { setError('Period close failed'); }
  }
  async function handleRecalc() {
    setError(''); setRecalcResult(null);
    try {
      const res = await recalcAfterRevaluation(Number(assetId));
      setRecalcResult(res);
    } catch (e) { setError('Recalc failed'); }
  }
  async function handleExport(format: 'xlsx'|'csv') {
    setExporting(true);
    try {
      const blob = await exportDeprReports(period, format);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `depreciation_report.${format}`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (e) { setError('Export failed'); }
    setExporting(false);
  }

  return (
    <div className="p-8 space-y-8">
      <h1 className="text-3xl font-bold mb-4">Financial & Depreciation Management</h1>
      {error && <div className="text-red-500 mb-2">{error}</div>}

      {/* Asset ID selector */}
      <div className="mb-4">
        <label className="font-bold mr-2">Asset ID:</label>
        <input type="number" value={assetId} onChange={e => setAssetId(e.target.value)} className="border p-2 rounded w-32" />
      </div>

      {/* Acquisition Cost */}
      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="font-bold mb-2">Record Acquisition Cost</h2>
        <input placeholder="Amount" value={acq.amount} onChange={e => setAcq({ ...acq, amount: e.target.value })} className="border p-2 rounded mr-2 w-24" />
        <select value={acq.currency} onChange={e => setAcq({ ...acq, currency: e.target.value })} className="border p-2 rounded mr-2">
          <option value="USD">USD</option>
          <option value="ZiG">ZiG</option>
        </select>
        <input placeholder="FX Rate" value={acq.fx_rate} onChange={e => setAcq({ ...acq, fx_rate: e.target.value })} className="border p-2 rounded mr-2 w-24" />
        <input placeholder="Taxes" value={acq.taxes} onChange={e => setAcq({ ...acq, taxes: e.target.value })} className="border p-2 rounded mr-2 w-24" />
        <input type="date" value={acq.date} onChange={e => setAcq({ ...acq, date: e.target.value })} className="border p-2 rounded mr-2" />
        <button onClick={handleAcquisition} className="bg-blue-600 text-white px-4 py-2 rounded">Record</button>
        {acqResult && <div className="mt-2 text-green-700">Success</div>}
      </div>

      {/* Capex/Opex Transaction */}
      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="font-bold mb-2">Post Capex/Opex Transaction</h2>
        <select value={tx.tx_type} onChange={e => setTx({ ...tx, tx_type: e.target.value })} className="border p-2 rounded mr-2">
          <option value="capex">Capex</option>
          <option value="opex">Opex</option>
        </select>
        <input placeholder="Amount" value={tx.amount} onChange={e => setTx({ ...tx, amount: e.target.value })} className="border p-2 rounded mr-2 w-24" />
        <select value={tx.currency} onChange={e => setTx({ ...tx, currency: e.target.value })} className="border p-2 rounded mr-2">
          <option value="USD">USD</option>
          <option value="ZiG">ZiG</option>
        </select>
        <input placeholder="FX Rate" value={tx.fx_rate} onChange={e => setTx({ ...tx, fx_rate: e.target.value })} className="border p-2 rounded mr-2 w-24" />
        <input type="date" value={tx.date} onChange={e => setTx({ ...tx, date: e.target.value })} className="border p-2 rounded mr-2" />
        <input placeholder="Description" value={tx.description} onChange={e => setTx({ ...tx, description: e.target.value })} className="border p-2 rounded mr-2 w-48" />
        <button onClick={handleTx} className="bg-blue-600 text-white px-4 py-2 rounded">Post</button>
        {txResult && <div className="mt-2 text-green-700">Success</div>}
      </div>

      {/* Revaluation/Impairment */}
      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="font-bold mb-2">Revalue Asset / Impairment Test</h2>
        <input placeholder="New Value" value={reval.new_value} onChange={e => setReval({ ...reval, new_value: e.target.value })} className="border p-2 rounded mr-2 w-24" />
        <input type="date" value={reval.revaluation_date} onChange={e => setReval({ ...reval, revaluation_date: e.target.value })} className="border p-2 rounded mr-2" />
        <input placeholder="Reason" value={reval.reason} onChange={e => setReval({ ...reval, reason: e.target.value })} className="border p-2 rounded mr-2 w-48" />
        <button onClick={handleReval} className="bg-blue-600 text-white px-4 py-2 rounded">Revalue</button>
        {revalResult && <div className="mt-2 text-green-700">Success</div>}
      </div>

      {/* Book Value Calculation */}
      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="font-bold mb-2">Calculate Book Value</h2>
        <input type="date" value={bookAsOf} onChange={e => setBookAsOf(e.target.value)} className="border p-2 rounded mr-2" />
        <button onClick={handleBookValue} className="bg-blue-600 text-white px-4 py-2 rounded">Calculate</button>
        {bookValue && <div className="mt-2">Book Value: <span className="font-bold">{bookValue.book_value}</span></div>}
      </div>

      {/* Depreciation Policy */}
      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="font-bold mb-2">Set Depreciation Policy</h2>
        <select value={policy.method} onChange={e => setPolicy({ ...policy, method: e.target.value })} className="border p-2 rounded mr-2">
          <option value="SLM">Straight-Line</option>
          <option value="DB">Declining Balance</option>
        </select>
        <input placeholder="Useful Life (years)" value={policy.useful_life} onChange={e => setPolicy({ ...policy, useful_life: e.target.value })} className="border p-2 rounded mr-2 w-32" />
        <input placeholder="Residual Value" value={policy.residual_value} onChange={e => setPolicy({ ...policy, residual_value: e.target.value })} className="border p-2 rounded mr-2 w-32" />
        <input type="date" value={policy.start_date} onChange={e => setPolicy({ ...policy, start_date: e.target.value })} className="border p-2 rounded mr-2" />
        <button onClick={handlePolicy} className="bg-blue-600 text-white px-4 py-2 rounded">Set Policy</button>
        {policyResult && <div className="mt-2 text-green-700">Success</div>}
      </div>

      {/* Preview Depreciation Schedule */}
      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="font-bold mb-2">Preview Depreciation Schedule</h2>
        <input placeholder="Asset Cost" value={previewAmount} onChange={e => setPreviewAmount(e.target.value)} className="border p-2 rounded mr-2 w-32" />
        <button onClick={handlePreview} className="bg-blue-600 text-white px-4 py-2 rounded">Preview</button>
        {preview && (
          <div className="mt-2 overflow-x-auto">
            <table className="min-w-max text-xs border">
              <thead><tr><th>Period</th><th>Expense</th><th>Accum</th><th>NBV</th></tr></thead>
              <tbody>
                {preview.map((row: any, idx: number) => (
                  <tr key={idx}>
                    <td>{row.period}</td>
                    <td>{row.expense.toFixed(2)}</td>
                    <td>{row.accum.toFixed(2)}</td>
                    <td>{row.nbv.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Run Period Close */}
      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="font-bold mb-2">Run Depreciation Period Close</h2>
        <input placeholder="Period (YYYY-MM)" value={period} onChange={e => setPeriod(e.target.value)} className="border p-2 rounded mr-2 w-32" />
        <button onClick={handlePeriodClose} className="bg-blue-600 text-white px-4 py-2 rounded">Run</button>
        {periodResult && <div className="mt-2 text-green-700">{periodResult.message || 'Success'}</div>}
      </div>

      {/* Recalc after Revaluation/Transfer */}
      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="font-bold mb-2">Recalculate After Revaluation/Transfer</h2>
        <button onClick={handleRecalc} className="bg-blue-600 text-white px-4 py-2 rounded">Recalc</button>
        {recalcResult && <div className="mt-2 text-green-700">{recalcResult.message || 'Success'}</div>}
      </div>

      {/* Export Depreciation Reports */}
      <div className="bg-white p-4 rounded shadow mb-4">
        <h2 className="font-bold mb-2">Export Depreciation Reports</h2>
        <button onClick={() => handleExport('xlsx')} className="bg-blue-600 text-white px-4 py-2 rounded mr-2" disabled={exporting}>Export XLSX</button>
        <button onClick={() => handleExport('csv')} className="bg-blue-600 text-white px-4 py-2 rounded" disabled={exporting}>Export CSV</button>
      </div>
    </div>
  );
};

export default Finance;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as reportsApi from '@/lib/reportsApi';

// Map report keys to drill-down fetchers (customized for some reports)
import axios from 'axios';
const drilldownFetchers: Record<string, (id: any) => Promise<any>> = {
  // Asset Register: fetch asset details
  'asset-register': async (id: any) => {
    const res = await axios.get(`/api/assets/${id}`);
    return res.data;
  },
  // Maintenance: fetch maintenance log for asset
  'maintenance': async (id: any) => {
    const res = await axios.get(`/api/assets/${id}/maintenance`);
    return res.data;
  },
  // Default stub
  // Add more as needed
};

const getTableColumns = (data: any[]): string[] => {
  if (!data || !data.length) return [];
  return Object.keys(data[0]);
};

const reportGroups = [
  {
    name: 'Asset Lifecycle',
    reports: [
      { key: 'asset-register', label: 'Asset Register' },
      { key: 'asset-movement', label: 'Asset Movement' },
      { key: 'asset-status', label: 'Asset Status' },
      { key: 'maintenance', label: 'Maintenance' },
      { key: 'warranty-expiry', label: 'Warranty & Service Expiry' },
      { key: 'asset-utilization', label: 'Asset Utilization' },
    ],
  },
  {
    name: 'QR Code & Audit',
    reports: [
      { key: 'audit-verification', label: 'Audit Verification' },
      { key: 'scan-activity', label: 'Scan Activity' },
      { key: 'discrepancy', label: 'Discrepancy' },
      { key: 'qr-integrity', label: 'QR Code Integrity' },
    ],
  },
  {
    name: 'Financial & Depreciation',
    reports: [
      { key: 'depreciation-schedule', label: 'Depreciation Schedule' },
      { key: 'book-value', label: 'Book Value' },
      { key: 'acquisition-capex', label: 'Acquisition & Capex' },
      { key: 'disposal-proceeds', label: 'Disposal & Proceeds' },
      { key: 'multi-currency', label: 'Multi-Currency Valuation' },
      { key: 'financial-compliance', label: 'Financial Compliance' },
    ],
  },
  {
    name: 'Security & Compliance',
    reports: [
      { key: 'user-access', label: 'User Access & Activity' },
      { key: 'audit-trail', label: 'Audit Trail' },
      { key: 'role-permissions', label: 'Role & Permissions' },
      { key: 'compliance-checklist', label: 'Compliance Checklist' },
      { key: 'backup-protection', label: 'System Backup & Data Protection' },
    ],
  },
  {
    name: 'AI Insights',
    reports: [
      { key: 'predictive-maintenance', label: 'Predictive Maintenance' },
      { key: 'asset-classification', label: 'Asset Classification' },
      { key: 'optimal-disposal', label: 'Optimal Disposal Timing' },
      { key: 'anomaly-detection', label: 'Anomaly Detection' },
      { key: 'budget-forecast', label: 'Budget Forecast' },
    ],
  },
  {
    name: 'Operational Efficiency',
    reports: [
      { key: 'turnaround-time', label: 'Turnaround Time' },
      { key: 'mobile-usage', label: 'Mobile Usage' },
      { key: 'sync', label: 'Synchronization' },
      { key: 'compliance-summary', label: 'Compliance Report Generation Summary' },
    ],
  },
];


const ReportsDashboard = () => {
  const navigate = useNavigate();
  const [selectedGroup, setSelectedGroup] = useState(0);
  const [selectedReport, setSelectedReport] = useState('');
  const [reportData, setReportData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState('');
  const [drillDetail, setDrillDetail] = useState<any>(null);
  const [drillLoading, setDrillLoading] = useState(false);
  // Scheduling
  const [showSchedule, setShowSchedule] = useState(false);
  const [scheduleEmails, setScheduleEmails] = useState('');
  const [scheduleFreq, setScheduleFreq] = useState('monthly');
  const [scheduleMsg, setScheduleMsg] = useState('');
  const [scheduling, setScheduling] = useState(false);

  async function handleFetchReport(key: string) {
    setError(''); setLoading(true); setReportData(null); setSelectedReport(key); setDrillDetail(null);
    try {
      // Dynamic call
      const fn = (reportsApi as any)[`get${key.replace(/(^|\-)(\w)/g, (_: any, __: any, c: string) => c.toUpperCase())}`];
      if (fn) {
        const res = await fn();
        setReportData(res);
      } else {
        setError('Report not implemented');
      }
    } catch (e) {
      setError('Failed to fetch report');
    }
    setLoading(false);
  }

  async function handleExport(format: 'xlsx'|'pdf') {
    setExporting(true);
    try {
      const blob = await reportsApi.exportReport(selectedReport, format);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${selectedReport}.${format}`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (e) {
      setError('Export failed');
    }
    setExporting(false);
  }

  async function handleDrillDown(id: any) {
    setDrillLoading(true); setDrillDetail(null); setError('');
    try {
      const fetcher = drilldownFetchers[selectedReport];
      if (fetcher) {
        const detail = await fetcher(id);
        setDrillDetail(detail);
      } else {
        setError('No drill-down available for this report.');
      }
    } catch (e) {
      setError('Drill-down failed');
    }
    setDrillLoading(false);
  }

  async function handleSchedule() {
    setScheduling(true); setScheduleMsg(''); setError('');
    try {
      const emails = scheduleEmails.split(',').map(e => e.trim()).filter(Boolean);
      const res = await reportsApi.scheduleReport(selectedReport, { frequency: scheduleFreq, emails });
      setScheduleMsg('Report scheduled successfully!');
    } catch (e) {
      setError('Failed to schedule report');
    }
    setScheduling(false);
  }

  return (
    <div className="p-8 space-y-8">
      <button
        className="mb-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        onClick={() => navigate('/')}
      >
        Home
      </button>
      <h1 className="text-3xl font-bold mb-4">Reports Dashboard</h1>
      {error && <div className="text-red-500 mb-2">{error}</div>}
      <div className="flex space-x-4 mb-4">
        {reportGroups.map((group, idx) => (
          <button key={group.name} onClick={() => { setSelectedGroup(idx); setSelectedReport(''); setReportData(null); setDrillDetail(null); }}
            className={`px-4 py-2 rounded ${selectedGroup === idx ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>{group.name}</button>
        ))}
      </div>
      <div className="flex space-x-4 mb-4">
        {reportGroups[selectedGroup].reports.map(r => (
          <button key={r.key} onClick={() => handleFetchReport(r.key)}
            className={`px-3 py-1 rounded ${selectedReport === r.key ? 'bg-blue-500 text-white' : 'bg-gray-100'}`}>{r.label}</button>
        ))}
      </div>
      <div className="mb-4 flex items-center space-x-2">
        {selectedReport && (
          <>
            <button onClick={() => handleExport('xlsx')} className="bg-blue-600 text-white px-4 py-2 rounded mr-2" disabled={exporting}>Export XLSX</button>
            <button onClick={() => handleExport('pdf')} className="bg-blue-600 text-white px-4 py-2 rounded mr-2" disabled={exporting}>Export PDF</button>
            <button onClick={() => setShowSchedule(v => !v)} className="bg-green-600 text-white px-4 py-2 rounded">{showSchedule ? 'Cancel' : 'Schedule Auto-Report'}</button>
          </>
        )}
      </div>
      {showSchedule && (
        <div className="mb-4 bg-gray-50 p-4 rounded border flex items-center space-x-2">
          <input placeholder="Emails (comma separated)" value={scheduleEmails} onChange={e => setScheduleEmails(e.target.value)} className="border p-2 rounded mr-2 w-64" />
          <select value={scheduleFreq} onChange={e => setScheduleFreq(e.target.value)} className="border p-2 rounded mr-2">
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
          <button onClick={handleSchedule} className="bg-blue-600 text-white px-4 py-2 rounded" disabled={scheduling}>Schedule</button>
          {scheduleMsg && <span className="text-green-700 ml-2">{scheduleMsg}</span>}
        </div>
      )}
      <div className="bg-white p-4 rounded shadow min-h-[200px]">
        {loading && <div>Loading...</div>}
        {reportData && Array.isArray(reportData.data) && reportData.data.length > 0 ? (
          <div className="overflow-x-auto">
            <h2 className="font-bold mb-2">{reportData.report}</h2>
            <table className="min-w-max text-xs border">
              <thead>
                <tr>
                  {getTableColumns(reportData.data).map(col => <th key={col}>{col}</th>)}
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {reportData.data.map((row: any, idx: number) => (
                  <tr key={idx}>
                    {getTableColumns(reportData.data).map(col => <td key={col}>{row[col]}</td>)}
                    <td>
                      <button className="text-blue-600 underline" onClick={() => handleDrillDown(row.id || idx)}>View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : reportData && (
          <>
            <h2 className="font-bold mb-2">{reportData.report}</h2>
            <pre className="text-xs bg-gray-100 p-2 rounded overflow-x-auto">{JSON.stringify(reportData.data, null, 2)}</pre>
          </>
        )}
        {drillLoading && <div>Loading details...</div>}
        {drillDetail && (
          <div className="mt-4 bg-gray-50 p-4 rounded border">
            <h3 className="font-bold mb-2">Drill-Down Details</h3>
            <pre className="text-xs bg-gray-100 p-2 rounded overflow-x-auto">{JSON.stringify(drillDetail, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportsDashboard;

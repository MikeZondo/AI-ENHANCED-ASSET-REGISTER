// API helpers for Depreciation endpoints
import axios from 'axios';

// Set depreciation policy
export async function setDepreciationPolicy(assetId: number, data: { method: 'SLM'|'DB', useful_life: number, residual_value: number, start_date: string }) {
  return axios.post(`/api/depr/assets/${assetId}/policy`, data).then(r => r.data);
}

// Preview depreciation schedule
export async function previewDepreciation(assetId: number, data: { method: 'SLM'|'DB', useful_life: number, residual_value: number, start_date: string, amount: number }) {
  return axios.post(`/api/depr/assets/${assetId}/preview`, data).then(r => r.data);
}

// Run period close
export async function runPeriodClose(period: string) {
  return axios.post(`/api/depr/run`, null, { params: { period } }).then(r => r.data);
}

// Recalc after revaluation/transfer
export async function recalcAfterRevaluation(assetId: number) {
  return axios.post(`/api/depr/assets/${assetId}/recalc`).then(r => r.data);
}

// Export depreciation reports
export async function exportDeprReports(period?: string, format: 'xlsx'|'csv' = 'xlsx') {
  return axios.get(`/api/depr/reports`, { params: { period, format }, responseType: 'blob' }).then(r => r.data);
}

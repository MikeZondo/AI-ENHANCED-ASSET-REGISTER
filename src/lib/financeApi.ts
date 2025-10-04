// API helpers for Finance & Valuation endpoints
import axios from 'axios';

// Record acquisition cost
export async function recordAcquisitionCost(assetId: number, data: { amount: number, currency: string, fx_rate?: number, taxes?: number, date?: string }) {
  return axios.post(`/api/finance/assets/${assetId}/acquisition`, data).then(r => r.data);
}

// Post capex/opex transaction
export async function postCapexOrOpex(assetId: number, data: { tx_type: 'capex'|'opex', amount: number, currency: string, fx_rate?: number, date?: string, description?: string }) {
  return axios.post(`/api/finance/assets/${assetId}/transactions`, data).then(r => r.data);
}

// Revalue asset / impairment test
export async function revalueAsset(assetId: number, data: { new_value: number, revaluation_date?: string, reason?: string }) {
  return axios.post(`/api/finance/assets/${assetId}/revaluation`, data).then(r => r.data);
}

// Calculate book value
export async function calculateBookValue(assetId: number, as_of?: string) {
  return axios.get(`/api/finance/assets/${assetId}/bookvalue`, { params: { as_of } }).then(r => r.data);
}

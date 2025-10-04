// API helpers for AI Insights endpoints
import axios from 'axios';

// Intelligent asset classification
export async function classifyAssetAI(fields: { name: string, specs: string, category_hints?: string, supplier?: string }) {
  return axios.post('/api/ai/classify', fields).then(r => r.data);
}

// Predictive maintenance risk
export async function predictMaintenanceRisk(assetId: number) {
  return axios.get(`/api/ai/assets/${assetId}/risk`).then(r => r.data);
}

// Recommend service schedule
export async function recommendServiceSchedule(data: { assetId: number, usage?: string, history?: any }) {
  return axios.post('/api/ai/maintenance/recommend', data).then(r => r.data);
}

// Recommend depreciation method
export async function recommendDepreciationMethod(data: { assetId: number, usage?: string, category?: string }) {
  return axios.post('/api/ai/depr/recommend', data).then(r => r.data);
}

// Recommend disposal timing
export async function recommendDisposalTiming(assetId: number) {
  return axios.get(`/api/ai/assets/${assetId}/disposal-timing`).then(r => r.data);
}

// Anomaly detection
export async function anomalyDetection(data: { type: string, payload: any }) {
  return axios.post('/api/ai/anomalies', data).then(r => r.data);
}

// Forecast budget
export async function forecastBudget(horizon: string = '12m') {
  return axios.get(`/api/ai/forecast?horizon=${horizon}`).then(r => r.data);
}

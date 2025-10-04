// API helpers for Compliance & Governance endpoints
import axios from 'axios';

export async function configureComplianceProfile(data: { name: string, config: any }) {
  return axios.post('/api/compliance/profile', data).then(r => r.data);
}

export async function runComplianceCheck(scope: 'asset'|'period') {
  return axios.post(`/api/compliance/check?scope=${scope}`).then(r => r.data);
}

export async function backupNow() {
  return axios.post('/api/compliance/admin/backup').then(r => r.data);
}

export async function scheduleBackup() {
  return axios.post('/api/compliance/admin/backup/schedule').then(r => r.data);
}

export async function dataExport() {
  return axios.post('/api/compliance/governance/export').then(r => r.data);
}

export async function dataPurge() {
  return axios.post('/api/compliance/governance/purge').then(r => r.data);
}

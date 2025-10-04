// API helpers for Audit endpoints
import axios from 'axios';

export async function searchAuditLogs(params: { user?: number, entity?: string, from?: string, to?: string }) {
  return axios.get('/api/audit', { params }).then(r => r.data);
}

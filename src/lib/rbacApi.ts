// API helpers for RBAC endpoints
import axios from 'axios';

export async function createRole(data: { name: string, description?: string }) {
  return axios.post('/api/rbac/roles', data).then(r => r.data);
}

export async function setRolePermissions(roleId: number, perms: number[]) {
  return axios.post(`/api/rbac/roles/${roleId}/perms`, { perms }).then(r => r.data);
}

export async function assignRoleToUser(userId: number, roleId: number) {
  return axios.post(`/api/rbac/users/${userId}/roles/${roleId}`).then(r => r.data);
}

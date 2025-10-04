import axios from 'axios';

export async function deleteUser(userId: number) {
  return axios.delete(`/api/rbac/users/${userId}`).then(r => r.data);
}

export async function listUsers() {
  return axios.get('/api/users').then(r => r.data);
}

// API helpers for Authentication & Session endpoints
import axios from 'axios';

export async function registerUser(data: { username: string, password: string, email?: string }) {
  return axios.post('/api/auth/register', data).then(r => r.data);
}

export async function inviteUser(data: { email: string }) {
  return axios.post('/api/auth/invite', data).then(r => r.data);
}

export async function login(data: { username: string, password: string }) {
  return axios.post('/api/auth/login', data).then(r => r.data);
}

export async function refreshToken() {
  return axios.post('/api/auth/refresh').then(r => r.data);
}

export async function logout() {
  return axios.post('/api/auth/logout').then(r => r.data);
}

export async function enable2FA() {
  return axios.post('/api/auth/2fa/enable').then(r => r.data);
}

export async function verify2FA(data: { code: string }) {
  return axios.post('/api/auth/2fa/verify', data).then(r => r.data);
}

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:4000/api';

function getToken() {
  return localStorage.getItem('fixly_token');
}

function setToken(token) {
  if (token) {
    localStorage.setItem('fixly_token', token);
  } else {
    localStorage.removeItem('fixly_token');
  }
}

async function request(path, options = {}) {
  const token = getToken();
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  } catch (error) {
    throw new Error('Unable to reach backend server');
  }

  const body = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(body?.message || 'Request failed');
  }
  return body;
}

export async function loginUser(credentials) {
  return request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) });
}

export async function registerUser(data) {
  return request('/auth/register', { method: 'POST', body: JSON.stringify(data) });
}

export async function loadMe() {
  return request('/auth/me');
}

export async function fetchTechnicians(params = {}) {
  const query = new URLSearchParams(params).toString();
  return request(`/technicians?${query}`);
}

export async function fetchTechnicianById(id) {
  return request(`/technicians/${id}`);
}

export async function fetchBookings() {
  return request('/bookings/mine');
}

export async function createBooking(booking) {
  return request('/bookings', { method: 'POST', body: JSON.stringify(booking) });
}

export async function cancelBooking(id) {
  return request(`/bookings/${id}`, { method: 'DELETE' });
}

export async function fetchAdminUsers() {
  return request('/admin/users');
}

export async function fetchAdminBookings() {
  return request('/admin/bookings');
}

export async function toggleUserSuspend(id) {
  return request(`/admin/users/${id}/suspend`, { method: 'PUT' });
}

export { getToken, setToken };

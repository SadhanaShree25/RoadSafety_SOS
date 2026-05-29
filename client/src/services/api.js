import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({ baseURL: API_URL });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('roadsos_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authApi = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  me: () => api.get('/auth/me'),
  updateProfile: (data) => api.patch('/auth/me', data),
};

export const contactsApi = {
  list: () => api.get('/contacts'),
  create: (data) => api.post('/contacts', data),
  update: (id, data) => api.put(`/contacts/${id}`, data),
  remove: (id) => api.delete(`/contacts/${id}`),
};

export const sosApi = {
  trigger: (data) => api.post('/sos/trigger', data),
  detect: (data) => api.post('/sos/detect', data),
  cancel: (id) => api.post(`/sos/cancel/${id}`),
  resolve: (id) => api.post(`/sos/resolve/${id}`),
  active: () => api.get('/sos/active'),
  history: () => api.get('/sos/history'),
  track: (token) => api.get(`/sos/track/${token}`),
  location: (data) => api.post('/sos/location', data),
  offline: (data) => api.post('/sos/offline', data),
};

export const aiApi = {
  severity: (formData) => api.post('/ai/severity', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  severityDemo: (severity) => api.post('/ai/severity/demo', { severity }),
  history: () => api.get('/ai/history'),
};

export const analyticsApi = {
  dashboard: () => api.get('/analytics/dashboard'),
};

export const servicesApi = {
  nearby: (lat, lng, type) => api.get('/services/nearby', { params: { lat, lng, type } }),
};

export const assistantApi = {
  chat: (message, language, lat, lng) => api.post('/assistant/chat', { message, language, lat, lng }),
};

export default api;

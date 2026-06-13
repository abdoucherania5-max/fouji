import axios from 'axios';

const API = axios.create({
  baseURL: '/api'
});

// Auth
export const register = (data) => API.post('/auth/register', data);
export const login = (data) => API.post('/auth/login', data);
export const getMe = () => API.get('/auth/me');

// Sessions
export const getTodaySessions = (group) =>
  API.get('/sessions', { params: group ? { group } : {} });

export const getAllSessions = (group) =>
  API.get('/sessions/all', { params: group ? { group } : {} });

export const createSession = (data) => API.post('/sessions', data);
export const deleteSession = (id) => API.delete(`/sessions/${id}`);

export default API;

import API from './api';

export const register = (name, email, password) =>
  API.post('/auth/register', { name, email, password });

export const login = (email, password) =>
  API.post('/auth/login', { email, password });

export const getProfile = () =>
  API.get('/auth/profile');

export const updateProfile = (userData) =>
  API.put('/auth/profile', userData);

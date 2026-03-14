import API from './api';

export const getDashboardStats = () =>
  API.get('/admin/dashboard');

export const getAdminUsers = () =>
  API.get('/admin/users');

export const getAdminUserById = (id) =>
  API.get(`/admin/users/${id}`);

export const updateAdminUser = (id, userData) =>
  API.put(`/admin/users/${id}`, userData);

export const deleteAdminUser = (id) =>
  API.delete(`/admin/users/${id}`);

export const getAdminOrders = (params = {}) => {
  const { page = 1, pageSize = 20, status = '' } = params;
  const query = new URLSearchParams({ page, pageSize });
  if (status) query.set('status', status);
  return API.get(`/admin/orders?${query}`);
};

export const updateOrderStatus = (id, status) =>
  API.put(`/admin/orders/${id}/status`, { status });

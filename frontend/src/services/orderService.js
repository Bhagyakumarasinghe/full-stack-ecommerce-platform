import API from './api';

export const createOrder = (orderData) =>
  API.post('/orders', orderData);

export const getOrderById = (id) =>
  API.get(`/orders/${id}`);

export const getMyOrders = () =>
  API.get('/orders/myorders');

export const payOrder = (id) =>
  API.put(`/orders/${id}/pay`);

export const deliverOrder = (id) =>
  API.put(`/orders/${id}/deliver`);

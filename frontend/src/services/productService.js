import API from './api';

export const getProducts = (params = {}) => {
  const { page = 1, keyword = '', category = '', pageSize = 8 } = params;
  const query = new URLSearchParams({ page, pageSize });
  if (keyword) query.set('keyword', keyword);
  if (category) query.set('category', category);
  return API.get(`/products?${query}`);
};

export const getProductById = (id) =>
  API.get(`/products/${id}`);

export const getTopProducts = () =>
  API.get('/products/top');

export const getCategories = () =>
  API.get('/products/categories');

export const createProductReview = (productId, review) =>
  API.post(`/products/${productId}/reviews`, review);

export const createProduct = (productData) =>
  API.post('/products', productData);

export const updateProduct = (id, productData) =>
  API.put(`/products/${id}`, productData);

export const deleteProduct = (id) =>
  API.delete(`/products/${id}`);

export const uploadProductImage = (formData) =>
  API.post('/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

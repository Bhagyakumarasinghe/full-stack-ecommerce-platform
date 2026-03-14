import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Message from '../../components/Message';
import { InlineLoader } from '../../components/Loader';
import AdminLayout from './AdminLayout';
import { createProduct, uploadProductImage } from '../../services/productService';
import { getImageUrl, handleImageError } from '../../utils/image';

const CATEGORIES = ['Electronics', 'Clothing', 'Books', 'Home & Kitchen', 'Sports', 'Beauty', 'Toys', 'Automotive', 'Other'];

const AddProductPage = () => {
  const [form, setForm] = useState({
    name: '',
    price: '',
    description: '',
    category: 'Electronics',
    image: '',
    stock: '',
    brand: '',
  });
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('image', file);
    setUploading(true);
    try {
      const { data } = await uploadProductImage(formData);
      setForm({ ...form, image: data.image });
    } catch (err) {
      setError('Image upload failed: ' + (err.response?.data?.message || 'Unknown error'));
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.image) {
      return setError('Please provide a product image URL or upload an image');
    }
    setLoading(true);
    try {
      await createProduct({
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      });
      navigate('/admin/products');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
        <Link to="/admin/products" className="btn btn-secondary btn-sm">← Back</Link>
        <h1 className="admin-page-title" style={{ marginBottom: 0 }}>➕ Add New Product</h1>
      </div>

      {error && <Message type="danger">{error}</Message>}

      <div className="form-card" style={{ maxWidth: 720 }}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Product Name *</label>
            <input name="name" className="form-control" placeholder="Enter product name" value={form.name} onChange={handleChange} required />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Price (USD) *</label>
              <input name="price" type="number" step="0.01" min="0" className="form-control" placeholder="0.00" value={form.price} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Stock Quantity *</label>
              <input name="stock" type="number" min="0" className="form-control" placeholder="0" value={form.stock} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Category *</label>
              <select name="category" className="form-control" value={form.category} onChange={handleChange} required>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Brand</label>
              <input name="brand" className="form-control" placeholder="Brand name" value={form.brand} onChange={handleChange} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea name="description" className="form-control" placeholder="Describe the product..." value={form.description} onChange={handleChange} rows={4} required />
          </div>

          <div className="form-group">
            <label className="form-label">Product Image</label>
            <input name="image" className="form-control" placeholder="https://example.com/image.jpg" value={form.image} onChange={handleChange} />
            <div className="form-hint">Or upload an image file:</div>
            <input type="file" accept="image/*" onChange={handleImageUpload} style={{ marginTop: 8 }} />
            {uploading && <div style={{ marginTop: 8, color: 'var(--primary)', fontSize: '0.85rem' }}>Uploading... <InlineLoader /></div>}
            {form.image && !uploading && (
              <img src={getImageUrl(form.image)} alt="Preview" onError={handleImageError} style={{ marginTop: 10, width: 120, height: 120, objectFit: 'cover', borderRadius: 8, border: '1px solid var(--border)' }} />
            )}
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <button type="submit" className="btn btn-primary btn-lg" disabled={loading || uploading}>
              {loading ? <InlineLoader /> : '✅ Create Product'}
            </button>
            <Link to="/admin/products" className="btn btn-secondary btn-lg">Cancel</Link>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
};

export default AddProductPage;

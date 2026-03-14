import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Message from '../../components/Message';
import Loader from '../../components/Loader';
import { InlineLoader } from '../../components/Loader';
import AdminLayout from './AdminLayout';
import { getProductById, updateProduct, uploadProductImage } from '../../services/productService';
import { getImageUrl, handleImageError } from '../../utils/image';

const CATEGORIES = ['Electronics', 'Clothing', 'Books', 'Home & Kitchen', 'Sports', 'Beauty', 'Toys', 'Automotive', 'Other'];

const EditProductPage = () => {
  const { id } = useParams();
  const [form, setForm] = useState({
    name: '', price: '', description: '', category: '', image: '', stock: '', brand: '',
  });
  const [loadingProduct, setLoadingProduct] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await getProductById(id);
        setForm({
          name: data.name,
          price: data.price,
          description: data.description,
          category: data.category,
          image: data.image,
          stock: data.stock,
          brand: data.brand || '',
        });
      } catch (err) {
        setError('Failed to load product');
      } finally {
        setLoadingProduct(false);
      }
    };
    fetchProduct();
  }, [id]);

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
      setError('Image upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      await updateProduct(id, {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      });
      setSuccess('Product updated successfully!');
      setTimeout(() => navigate('/admin/products'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  if (loadingProduct) return <AdminLayout><Loader /></AdminLayout>;

  return (
    <AdminLayout>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}>
        <Link to="/admin/products" className="btn btn-secondary btn-sm">← Back</Link>
        <h1 className="admin-page-title" style={{ marginBottom: 0 }}>✏️ Edit Product</h1>
      </div>

      {error && <Message type="danger">{error}</Message>}
      {success && <Message type="success">{success}</Message>}

      <div className="form-card" style={{ maxWidth: 720 }}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Product Name *</label>
            <input name="name" className="form-control" value={form.name} onChange={handleChange} required />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Price (USD) *</label>
              <input name="price" type="number" step="0.01" min="0" className="form-control" value={form.price} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Stock Quantity *</label>
              <input name="stock" type="number" min="0" className="form-control" value={form.stock} onChange={handleChange} required />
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
              <input name="brand" className="form-control" value={form.brand} onChange={handleChange} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea name="description" className="form-control" value={form.description} onChange={handleChange} rows={4} required />
          </div>

          <div className="form-group">
            <label className="form-label">Product Image URL</label>
            <input name="image" className="form-control" value={form.image} onChange={handleChange} />
            <div className="form-hint">Or upload a new image:</div>
            <input type="file" accept="image/*" onChange={handleImageUpload} style={{ marginTop: 8 }} />
            {uploading && <div style={{ marginTop: 8, color: 'var(--primary)', fontSize: '0.85rem' }}>Uploading... <InlineLoader /></div>}
            {form.image && (
              <img src={getImageUrl(form.image)} alt="Preview" onError={handleImageError} style={{ marginTop: 10, width: 120, height: 120, objectFit: 'cover', borderRadius: 8, border: '1px solid var(--border)' }} />
            )}
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <button type="submit" className="btn btn-primary btn-lg" disabled={loading || uploading}>
              {loading ? <InlineLoader /> : '💾 Save Changes'}
            </button>
            <Link to="/admin/products" className="btn btn-secondary btn-lg">Cancel</Link>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
};

export default EditProductPage;

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Loader from '../../components/Loader';
import Message from '../../components/Message';
import Pagination from '../../components/Pagination';
import AdminLayout from './AdminLayout';
import { getProducts, deleteProduct } from '../../services/productService';
import { formatLKR } from '../../utils/currency';
import { getImageUrl, handleImageError } from '../../utils/image';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [keyword, setKeyword] = useState('');
  const [searchInput, setSearchInput] = useState('');

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await getProducts({ page, keyword, pageSize: 10 });
      setProducts(data.products);
      setPages(data.pages);
      setTotal(data.total);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, [page, keyword]);

  const handleSearch = (e) => {
    e.preventDefault();
    setKeyword(searchInput);
    setPage(1);
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    try {
      await deleteProduct(id);
      setSuccess(`"${name}" deleted successfully`);
      fetchProducts();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Delete failed');
    }
  };

  return (
    <AdminLayout>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 className="admin-page-title" style={{ marginBottom: 0 }}>📦 Products</h1>
        <Link to="/admin/products/add" className="btn btn-primary">+ Add Product</Link>
      </div>

      {success && <Message type="success">{success}</Message>}
      {error && <Message type="danger">{error}</Message>}

      {/* Search */}
      <form onSubmit={handleSearch} className="search-bar" style={{ marginBottom: 20 }}>
        <div className="search-input-wrap">
          <span className="search-icon">🔍</span>
          <input
            className="search-input"
            type="text"
            placeholder="Search products..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary">Search</button>
        {keyword && (
          <button type="button" className="btn btn-secondary" onClick={() => { setKeyword(''); setSearchInput(''); setPage(1); }}>
            Clear
          </button>
        )}
      </form>

      {loading ? (
        <Loader />
      ) : (
        <>
          <div style={{ marginBottom: 12, color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            {total} products total
          </div>
          <div className="orders-table-wrapper">
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Rating</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product._id}>
                      <td>
                        <img src={getImageUrl(product.image)} alt={product.name} className="table-img" onError={handleImageError} />
                      </td>
                      <td style={{ maxWidth: 200 }}>
                        <div style={{ fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {product.name}
                        </div>
                        {product.brand && <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{product.brand}</div>}
                      </td>
                      <td>{product.category}</td>
                      <td style={{ fontWeight: 700 }}>{formatLKR(product.price)}</td>
                      <td>
                        <span className={`badge ${product.stock === 0 ? 'badge-cancelled' : product.stock <= 5 ? 'badge-pending' : 'badge-delivered'}`}>
                          {product.stock}
                        </span>
                      </td>
                      <td>⭐ {product.rating.toFixed(1)} ({product.numReviews})</td>
                      <td>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <Link to={`/admin/products/${product._id}/edit`} className="btn btn-secondary btn-sm">✏️ Edit</Link>
                          <button className="btn btn-danger btn-sm" onClick={() => handleDelete(product._id, product.name)}>🗑️</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <Pagination page={page} pages={pages} onPageChange={setPage} />
        </>
      )}
    </AdminLayout>
  );
};

export default ProductsPage;

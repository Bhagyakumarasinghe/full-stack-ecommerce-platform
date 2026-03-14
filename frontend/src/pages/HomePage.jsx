import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import Message from '../components/Message';
import Pagination from '../components/Pagination';
import { getProducts, getCategories } from '../services/productService';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchInput, setSearchInput] = useState('');

  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const keyword = queryParams.get('keyword') || '';
  const category = queryParams.get('category') || '';

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await getCategories();
        setCategories(data);
      } catch {}
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    setSearchInput(keyword);
    setPage(1);
  }, [keyword, category]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError('');
      try {
        const { data } = await getProducts({ page, keyword, category });
        setProducts(data.products);
        setPage(data.page);
        setPages(data.pages);
        setTotal(data.total);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load products');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [page, keyword, category]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      navigate(`/?keyword=${encodeURIComponent(searchInput.trim())}`);
    } else {
      navigate('/');
    }
  };

  const handleCategoryClick = (cat) => {
    if (cat === category) {
      navigate('/');
    } else {
      navigate(`/?category=${encodeURIComponent(cat)}`);
    }
  };

  return (
    <>
      {/* Hero */}
      {!keyword && !category && (
        <div className="hero">
          <div className="container">
            <h1>Welcome to ShopHub 🛍️</h1>
            <p>Discover thousands of products at amazing prices. Shop smart, shop easy.</p>
            <div className="hero-btns">
              <form onSubmit={handleSearch} style={{ display: 'flex', gap: 8 }}>
                <input
                  type="text"
                  placeholder="Search for products..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  style={{ padding: '10px 18px', borderRadius: 8, border: 'none', fontSize: '0.95rem', width: 280 }}
                />
                <button type="submit" className="btn btn-primary btn-lg">Search</button>
              </form>
            </div>
          </div>
        </div>
      )}

      <div className="container page-wrapper">
        {/* Category Chips */}
        {categories.length > 0 && (
          <div className="category-chips">
            <button
              className={`category-chip ${!category ? 'active' : ''}`}
              onClick={() => navigate('/')}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`category-chip ${category === cat ? 'active' : ''}`}
                onClick={() => handleCategoryClick(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Toolbar */}
        <div className="products-toolbar">
          <div>
            {keyword && (
              <h2 className="section-title">
                Results for: <span>"{keyword}"</span>
              </h2>
            )}
            {category && (
              <h2 className="section-title">
                Category: <span>{category}</span>
              </h2>
            )}
            {!keyword && !category && (
              <h2 className="section-title">Featured Products</h2>
            )}
          </div>
          {total > 0 && <span className="products-count">{total} products found</span>}
          {(keyword || category) && (
            <Link to="/" className="btn btn-secondary btn-sm">✕ Clear filters</Link>
          )}
        </div>

        {loading ? (
          <Loader />
        ) : error ? (
          <Message type="danger">{error}</Message>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🔍</div>
            <h3>No products found</h3>
            <p>Try adjusting your search or browse all products.</p>
            <Link to="/" className="btn btn-primary">Browse All Products</Link>
          </div>
        ) : (
          <>
            <div className="products-grid">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
            <Pagination page={page} pages={pages} onPageChange={setPage} />
          </>
        )}
      </div>
    </>
  );
};

export default HomePage;

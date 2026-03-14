import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Loader from '../components/Loader';
import Message from '../components/Message';
import Rating from '../components/Rating';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { getProductById, createProductReview } from '../services/productService';
import { formatLKR } from '../utils/currency';
import { getImageUrl, handleImageError } from '../utils/image';

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [qty, setQty] = useState(1);
  const [cartMsg, setCartMsg] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewError, setReviewError] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState('');

  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const fetchProduct = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await getProductById(id);
      setProduct(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Product not found');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) return navigate('/login');
    const result = await addToCart(product._id, qty);
    if (result.success) {
      setCartMsg('✅ Added to cart!');
      setTimeout(() => setCartMsg(''), 3000);
    } else {
      setCartMsg(`❌ ${result.message}`);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewError('');
    setReviewSuccess('');
    setReviewLoading(true);
    try {
      await createProductReview(product._id, { rating: reviewRating, comment: reviewComment });
      setReviewSuccess('Review submitted!');
      setReviewComment('');
      setReviewRating(5);
      fetchProduct();
    } catch (err) {
      setReviewError(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setReviewLoading(false);
    }
  };

  if (loading) return <div className="container page-wrapper"><Loader /></div>;
  if (error) return <div className="container page-wrapper"><Message type="danger">{error}</Message></div>;
  if (!product) return null;

  return (
    <div className="container page-wrapper">
      <Link to="/" className="btn btn-secondary btn-sm" style={{ marginBottom: 24 }}>
        ← Back to Products
      </Link>

      <div className="product-detail">
        {/* Image */}
        <div className="product-detail-image">
          <img src={getImageUrl(product.image)} alt={product.name} onError={handleImageError} />
        </div>

        {/* Info */}
        <div className="product-detail-info">
          <div className="product-detail-category">{product.category}</div>
          <h1 className="product-detail-name">{product.name}</h1>

          <div className="product-detail-rating">
            <Rating value={product.rating} numReviews={product.numReviews} size="lg" />
          </div>

          <div className="product-detail-price">{formatLKR(product.price)}</div>
          <p className="product-detail-description">{product.description}</p>

          <div className="product-detail-meta">
            {product.brand && (
              <div className="product-detail-meta-item">
                <strong>Brand:</strong> <span>{product.brand}</span>
              </div>
            )}
            <div className="product-detail-meta-item">
              <strong>Status:</strong>
              <span className={`product-stock ${product.stock === 0 ? 'out' : product.stock <= 5 ? 'low-stock' : ''}`}>
                {product.stock === 0 ? 'Out of Stock' : product.stock <= 5 ? `Only ${product.stock} left` : 'In Stock'}
              </span>
            </div>
          </div>

          {product.stock > 0 && (
            <div className="product-qty-selector">
              <span className="form-label" style={{ marginBottom: 0 }}>Qty:</span>
              <button className="qty-btn" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
              <span className="qty-value">{qty}</span>
              <button className="qty-btn" onClick={() => setQty(Math.min(product.stock, qty + 1))}>+</button>
            </div>
          )}

          {cartMsg && (
            <div style={{ marginBottom: 12, fontSize: '0.9rem', fontWeight: 600, color: cartMsg.includes('✅') ? 'var(--success)' : 'var(--danger)' }}>
              {cartMsg}
            </div>
          )}

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button
              className="btn btn-primary btn-lg"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              🛒 {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
            {isAuthenticated && product.stock > 0 && (
              <Link
                to="/cart"
                className="btn btn-outline btn-lg"
                onClick={handleAddToCart}
              >
                Buy Now
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="reviews-section">
        <div className="section-header">
          <h2 className="section-title">Customer Reviews ({product.numReviews})</h2>
        </div>

        {/* Write Review */}
        {isAuthenticated ? (
          <div className="review-form">
            <h3 style={{ marginBottom: 16, fontSize: '1rem', fontWeight: 700 }}>Write a Review</h3>
            {reviewError && <Message type="danger">{reviewError}</Message>}
            {reviewSuccess && <Message type="success">{reviewSuccess}</Message>}
            <form onSubmit={handleReviewSubmit}>
              <div className="form-group">
                <label className="form-label">Rating</label>
                <select
                  className="form-control"
                  value={reviewRating}
                  onChange={(e) => setReviewRating(Number(e.target.value))}
                  style={{ maxWidth: 200 }}
                >
                  <option value={5}>⭐⭐⭐⭐⭐ Excellent</option>
                  <option value={4}>⭐⭐⭐⭐ Good</option>
                  <option value={3}>⭐⭐⭐ Average</option>
                  <option value={2}>⭐⭐ Poor</option>
                  <option value={1}>⭐ Terrible</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Comment</label>
                <textarea
                  className="form-control"
                  placeholder="Share your experience with this product..."
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={reviewLoading}>
                {reviewLoading ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          </div>
        ) : (
          <Message type="info">
            <Link to="/login" style={{ color: 'inherit', fontWeight: 700 }}>Sign in</Link> to write a review
          </Message>
        )}

        {/* Reviews List */}
        {product.reviews.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', padding: '20px 0' }}>No reviews yet. Be the first!</p>
        ) : (
          product.reviews.map((review) => (
            <div key={review._id} className="review-card">
              <div className="review-header">
                <div className="review-avatar">{review.name.charAt(0).toUpperCase()}</div>
                <div className="review-meta">
                  <div className="review-author">{review.name}</div>
                  <div className="review-date">{new Date(review.createdAt).toLocaleDateString()}</div>
                </div>
                <Rating value={review.rating} />
              </div>
              <p className="review-comment">{review.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;

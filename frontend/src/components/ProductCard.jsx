import React from 'react';
import { Link } from 'react-router-dom';
import Rating from './Rating';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { formatLKR } from '../utils/currency';
import { getImageUrl, handleImageError } from '../utils/image';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    const result = await addToCart(product._id, 1);
    if (!result.success) {
      alert(result.message);
    }
  };

  const inStock = product.stock > 0;

  return (
    <Link to={`/product/${product._id}`} className="product-card" style={{ textDecoration: 'none' }}>
      <div className="product-card-image">
        <img src={getImageUrl(product.image)} alt={product.name} loading="lazy" onError={handleImageError} />
        {!inStock && <span className="product-card-badge out-of-stock">Out of Stock</span>}
        {inStock && product.stock <= 5 && (
          <span className="product-card-badge">Only {product.stock} left</span>
        )}
      </div>
      <div className="product-card-body">
        <div className="product-card-category">{product.category}</div>
        <div className="product-card-name">{product.name}</div>
        <div className="product-card-rating">
          <Rating value={product.rating} numReviews={product.numReviews} />
        </div>
        <div className="product-card-footer">
          <div className="product-card-price">{formatLKR(product.price)}</div>
          <button
            className={`btn btn-sm ${inStock ? 'btn-primary' : 'btn-secondary'}`}
            onClick={handleAddToCart}
            disabled={!inStock}
          >
            {inStock ? '+ Cart' : 'Sold Out'}
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;

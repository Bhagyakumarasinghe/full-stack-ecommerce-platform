import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import Message from '../components/Message';
import { formatLKR } from '../utils/currency';
import { getImageUrl, handleImageError } from '../utils/image';

const CartPage = () => {
  const { cartItems, totalPrice, removeFromCart, addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const shipping = totalPrice > 100 ? 0 : 9.99;
  const tax = +(totalPrice * 0.1).toFixed(2);
  const orderTotal = +(totalPrice + shipping + tax).toFixed(2);

  const handleQtyChange = async (productId, qty) => {
    if (qty < 1) return;
    await addToCart(productId, qty);
  };

  const handleCheckout = () => {
    if (!isAuthenticated) navigate('/login?redirect=checkout');
    else navigate('/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <div className="container page-wrapper">
        <div className="cart-empty">
          <div className="cart-empty-icon">🛒</div>
          <h2 style={{ marginBottom: 12 }}>Your cart is empty</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: 24 }}>
            Looks like you haven't added anything yet.
          </p>
          <Link to="/" className="btn btn-primary btn-lg">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container page-wrapper">
      <h1 className="page-title">🛒 Shopping Cart ({cartItems.length} {cartItems.length === 1 ? 'item' : 'items'})</h1>

      {totalPrice > 0 && totalPrice < 100 && (
        <Message type="info">
          Add {formatLKR(100 - totalPrice)} more to get FREE shipping!
        </Message>
      )}
      {totalPrice >= 100 && (
        <Message type="success">You qualify for FREE shipping! 🎉</Message>
      )}

      <div className="cart-layout">
        {/* Cart Items */}
        <div className="cart-table">
          {cartItems.map((item) => (
            <div key={item.product?._id || item._id} className="cart-item">
              <Link to={`/product/${item.product?._id || item._id}`} className="cart-item-img">
                <img src={getImageUrl(item.image)} alt={item.name} onError={handleImageError} />
              </Link>

              <div>
                <Link to={`/product/${item.product?._id || item._id}`} className="cart-item-name">
                  {item.name}
                </Link>
                <div className="cart-item-price">{formatLKR(item.price)} each</div>
              </div>

              <div className="d-flex align-center gap-2">
                <button className="qty-btn" onClick={() => handleQtyChange(item.product?._id || item.product, item.quantity - 1)}>−</button>
                <span className="qty-value">{item.quantity}</span>
                <button className="qty-btn" onClick={() => handleQtyChange(item.product?._id || item.product, item.quantity + 1)}>+</button>
              </div>

              <div className="cart-item-subtotal">{formatLKR(item.price * item.quantity)}</div>

              <button
                className="btn btn-danger btn-sm btn-icon"
                onClick={() => removeFromCart(item.product?._id || item.product)}
                title="Remove item"
              >
                🗑️
              </button>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div>
          <div className="order-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal ({cartItems.reduce((a, i) => a + i.quantity, 0)} items)</span>
              <span>{formatLKR(totalPrice)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span style={{ color: shipping === 0 ? 'var(--success)' : 'inherit' }}>
                {shipping === 0 ? 'FREE' : formatLKR(shipping)}
              </span>
            </div>
            <div className="summary-row">
              <span>Tax (10%)</span>
              <span>{formatLKR(tax)}</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>{formatLKR(orderTotal)}</span>
            </div>
            <button className="btn btn-primary btn-full btn-lg" style={{ marginTop: 16 }} onClick={handleCheckout}>
              Proceed to Checkout →
            </button>
            <Link to="/" className="btn btn-secondary btn-full" style={{ marginTop: 10 }}>
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { createOrder } from '../services/orderService';
import Message from '../components/Message';
import { InlineLoader } from '../components/Loader';
import { formatLKR } from '../utils/currency';
import { getImageUrl, handleImageError } from '../utils/image';

const STEPS = ['Shipping', 'Payment', 'Review'];

const CheckoutPage = () => {
  const [step, setStep] = useState(0);
  const [shipping, setShipping] = useState({ address: '', city: '', postalCode: '', country: '' });
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { cartItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const shippingCost = totalPrice >= 100 ? 0 : 9.99;
  const tax = +(totalPrice * 0.1).toFixed(2);
  const orderTotal = +(totalPrice + shippingCost + tax).toFixed(2);

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setStep(1);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    setError('');
    try {
      const orderItems = cartItems.map((item) => ({
        product: item.product?._id || item.product,
        name: item.name,
        image: item.image,
        price: item.price,
        quantity: item.quantity,
      }));

      const { data } = await createOrder({
        orderItems,
        shippingAddress: shipping,
        paymentMethod,
        itemsPrice: totalPrice,
        shippingPrice: shippingCost,
        taxPrice: tax,
        totalPrice: orderTotal,
      });

      await clearCart();
      navigate(`/orders/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="container page-wrapper">
      <h1 className="page-title">Checkout</h1>

      {/* Steps */}
      <div className="checkout-steps">
        {STEPS.map((s, i) => (
          <React.Fragment key={s}>
            <div className="checkout-step">
              <div className={`step-num ${i < step ? 'done' : i === step ? 'active' : ''}`}>
                {i < step ? '✓' : i + 1}
              </div>
              <span className={`step-label ${i === step ? 'active' : ''}`}>{s}</span>
            </div>
            {i < STEPS.length - 1 && <div className={`step-connector ${i < step ? 'done' : ''}`} />}
          </React.Fragment>
        ))}
      </div>

      <div className="cart-layout">
        <div>
          {/* Step 0: Shipping */}
          {step === 0 && (
            <div className="card">
              <h2 style={{ marginBottom: 24, fontSize: '1.2rem', fontWeight: 700 }}>📦 Shipping Address</h2>
              <form onSubmit={handleShippingSubmit}>
                <div className="form-group">
                  <label className="form-label">Street Address</label>
                  <input className="form-control" placeholder="123 Main St" value={shipping.address}
                    onChange={(e) => setShipping({ ...shipping, address: e.target.value })} required />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">City</label>
                    <input className="form-control" placeholder="New York" value={shipping.city}
                      onChange={(e) => setShipping({ ...shipping, city: e.target.value })} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Postal Code</label>
                    <input className="form-control" placeholder="10001" value={shipping.postalCode}
                      onChange={(e) => setShipping({ ...shipping, postalCode: e.target.value })} required />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Country</label>
                  <input className="form-control" placeholder="United States" value={shipping.country}
                    onChange={(e) => setShipping({ ...shipping, country: e.target.value })} required />
                </div>
                <button type="submit" className="btn btn-primary btn-lg">Continue to Payment →</button>
              </form>
            </div>
          )}

          {/* Step 1: Payment */}
          {step === 1 && (
            <div className="card">
              <h2 style={{ marginBottom: 24, fontSize: '1.2rem', fontWeight: 700 }}>💳 Payment Method</h2>
              <form onSubmit={handlePaymentSubmit}>
                {['Cash on Delivery', 'PayPal', 'Credit / Debit Card'].map((method) => (
                  <label key={method} style={{
                    display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
                    border: `2px solid ${paymentMethod === method ? 'var(--primary)' : 'var(--border)'}`,
                    borderRadius: 8, cursor: 'pointer', marginBottom: 10,
                    background: paymentMethod === method ? 'var(--primary-light)' : 'white',
                    transition: 'all 0.2s'
                  }}>
                    <input type="radio" value={method} checked={paymentMethod === method}
                      onChange={() => setPaymentMethod(method)} style={{ accentColor: 'var(--primary)' }} />
                    <span style={{ fontWeight: 600 }}>{method}</span>
                  </label>
                ))}
                <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                  <button type="button" className="btn btn-secondary" onClick={() => setStep(0)}>← Back</button>
                  <button type="submit" className="btn btn-primary btn-lg">Review Order →</button>
                </div>
              </form>
            </div>
          )}

          {/* Step 2: Review */}
          {step === 2 && (
            <div className="card">
              <h2 style={{ marginBottom: 20, fontSize: '1.2rem', fontWeight: 700 }}>🔍 Review Your Order</h2>

              {error && <Message type="danger">{error}</Message>}

              <div style={{ marginBottom: 20 }}>
                <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase' }}>Shipping To</h3>
                <p>{shipping.address}, {shipping.city}, {shipping.postalCode}, {shipping.country}</p>
              </div>
              <div className="divider" />
              <div style={{ marginBottom: 20 }}>
                <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase' }}>Payment</h3>
                <p>{paymentMethod}</p>
              </div>
              <div className="divider" />
              <div>
                <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase' }}>Items</h3>
                {cartItems.map((item) => (
                  <div key={item.product?._id || item._id} className="order-detail-item">
                    <img src={getImageUrl(item.image)} alt={item.name} onError={handleImageError} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600 }}>{item.name}</div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{item.quantity} × {formatLKR(item.price)}</div>
                    </div>
                    <div style={{ fontWeight: 700 }}>{formatLKR(item.quantity * item.price)}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
                <button className="btn btn-secondary" onClick={() => setStep(1)}>← Back</button>
                <button className="btn btn-success btn-lg" onClick={handlePlaceOrder} disabled={loading}>
                  {loading ? <InlineLoader /> : '✅ Place Order'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="order-summary">
          <h3>Order Summary</h3>
          {cartItems.map((item) => (
            <div key={item.product?._id || item._id} className="summary-row">
              <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {item.name} ×{item.quantity}
              </span>
              <span>{formatLKR(item.price * item.quantity)}</span>
            </div>
          ))}
          <div className="divider" />
          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatLKR(totalPrice)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span style={{ color: shippingCost === 0 ? 'var(--success)' : '' }}>
              {shippingCost === 0 ? 'FREE' : formatLKR(shippingCost)}
            </span>
          </div>
          <div className="summary-row">
            <span>Tax</span>
            <span>{formatLKR(tax)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>{formatLKR(orderTotal)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;

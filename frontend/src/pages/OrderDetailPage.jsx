import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Loader from '../components/Loader';
import Message from '../components/Message';
import { getOrderById, payOrder } from '../services/orderService';
import { useAuth } from '../context/AuthContext';
import { formatLKR } from '../utils/currency';
import { getImageUrl, handleImageError } from '../utils/image';

const OrderDetailPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [paying, setPaying] = useState(false);
  const { userInfo } = useAuth();

  const fetchOrder = async () => {
    try {
      const { data } = await getOrderById(id);
      setOrder(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Order not found');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOrder(); }, [id]);

  const handlePay = async () => {
    setPaying(true);
    try {
      await payOrder(id);
      fetchOrder();
    } catch (err) {
      setError('Payment failed');
    } finally {
      setPaying(false);
    }
  };

  const statusBadgeClass = (status) => ({
    pending: 'badge-pending',
    processing: 'badge-processing',
    shipped: 'badge-shipped',
    delivered: 'badge-delivered',
    cancelled: 'badge-cancelled',
  }[status] || 'badge-pending');

  if (loading) return <div className="container page-wrapper"><Loader /></div>;
  if (error) return <div className="container page-wrapper"><Message type="danger">{error}</Message></div>;
  if (!order) return null;

  return (
    <div className="container page-wrapper">
      <Link to="/orders" className="btn btn-secondary btn-sm" style={{ marginBottom: 24 }}>← Back to Orders</Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
        <h1 className="page-title" style={{ marginBottom: 0 }}>Order Details</h1>
        <span className={`badge ${statusBadgeClass(order.status)}`} style={{ fontSize: '0.9rem', padding: '5px 14px' }}>
          {order.status}
        </span>
      </div>

      <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 28 }}>
        Order #{order._id.slice(-8).toUpperCase()} · Placed on {new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
      </div>

      <div className="order-detail-grid">
        {/* Left Column */}
        <div>
          {/* Order Items */}
          <div className="order-detail-items" style={{ marginBottom: 20 }}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', fontWeight: 700 }}>
              Order Items ({order.orderItems.length})
            </div>
            {order.orderItems.map((item) => (
              <div key={item.product} className="order-detail-item">
                <img src={getImageUrl(item.image)} alt={item.name} onError={handleImageError} />
                <div style={{ flex: 1 }}>
                  <Link to={`/product/${item.product}`} style={{ fontWeight: 600, color: 'var(--primary)' }}>
                    {item.name}
                  </Link>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: 4 }}>
                    {item.quantity} × {formatLKR(item.price)}
                  </div>
                </div>
                <div style={{ fontWeight: 700 }}>{formatLKR(item.quantity * item.price)}</div>
              </div>
            ))}
          </div>

          {/* Shipping Info */}
          <div className="card" style={{ marginBottom: 20 }}>
            <h3 style={{ fontWeight: 700, marginBottom: 12 }}>📦 Shipping Address</h3>
            <p>
              {order.shippingAddress.address},<br />
              {order.shippingAddress.city}, {order.shippingAddress.postalCode},<br />
              {order.shippingAddress.country}
            </p>
            {order.isDelivered ? (
              <Message type="success">Delivered on {new Date(order.deliveredAt).toLocaleDateString()}</Message>
            ) : (
              <Message type="warning">Not yet delivered</Message>
            )}
          </div>

          {/* Payment Info */}
          <div className="card">
            <h3 style={{ fontWeight: 700, marginBottom: 12 }}>💳 Payment</h3>
            <p style={{ marginBottom: 12 }}>Method: {order.paymentMethod}</p>
            {order.isPaid ? (
              <Message type="success">Paid on {new Date(order.paidAt).toLocaleDateString()}</Message>
            ) : (
              <>
                <Message type="warning">Payment pending</Message>
                <button className="btn btn-success btn-full" onClick={handlePay} disabled={paying}>
                  {paying ? 'Processing...' : '💳 Mark as Paid (Demo)'}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Order Summary */}
        <div>
          <div className="order-summary">
            <h3>Price Breakdown</h3>
            <div className="summary-row"><span>Items</span><span>{formatLKR(order.itemsPrice)}</span></div>
            <div className="summary-row">
              <span>Shipping</span>
              <span style={{ color: order.shippingPrice === 0 ? 'var(--success)' : '' }}>
                {order.shippingPrice === 0 ? 'FREE' : formatLKR(order.shippingPrice)}
              </span>
            </div>
            <div className="summary-row"><span>Tax</span><span>{formatLKR(order.taxPrice)}</span></div>
            <div className="summary-row total"><span>Total</span><span>{formatLKR(order.totalPrice)}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage;

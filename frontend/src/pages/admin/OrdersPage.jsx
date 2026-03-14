import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Loader from '../../components/Loader';
import Message from '../../components/Message';
import Pagination from '../../components/Pagination';
import AdminLayout from './AdminLayout';
import { getAdminOrders, updateOrderStatus } from '../../services/adminService';
import { formatLKR } from '../../utils/currency';

const STATUS_OPTIONS = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const { data } = await getAdminOrders({ page, status: statusFilter });
      setOrders(data.orders);
      setPages(data.pages);
      setTotal(data.total);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOrders(); }, [page, statusFilter]);

  const handleStatusUpdate = async (id, newStatus) => {
    setUpdatingId(id);
    try {
      await updateOrderStatus(id, newStatus);
      setOrders(orders.map((o) => o._id === id ? { ...o, status: newStatus } : o));
    } catch (err) {
      setError('Failed to update status');
    } finally {
      setUpdatingId(null);
    }
  };

  const badgeClass = (status) => ({
    pending: 'badge-pending', processing: 'badge-processing', shipped: 'badge-shipped',
    delivered: 'badge-delivered', cancelled: 'badge-cancelled',
  }[status] || 'badge-pending');

  return (
    <AdminLayout>
      <h1 className="admin-page-title">🛒 Orders</h1>

      {error && <Message type="danger">{error}</Message>}

      {/* Status Filter */}
      <div className="category-chips" style={{ marginBottom: 20 }}>
        <button className={`category-chip ${!statusFilter ? 'active' : ''}`} onClick={() => { setStatusFilter(''); setPage(1); }}>All Orders</button>
        {STATUS_OPTIONS.map((s) => (
          <button key={s} className={`category-chip ${statusFilter === s ? 'active' : ''}`}
            onClick={() => { setStatusFilter(s); setPage(1); }}>
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      {loading ? (
        <Loader />
      ) : (
        <>
          <div style={{ marginBottom: 12, color: 'var(--text-muted)', fontSize: '0.85rem' }}>{total} orders</div>
          <div className="orders-table-wrapper">
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Total</th>
                    <th>Paid</th>
                    <th>Status</th>
                    <th>Update Status</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order._id}>
                      <td><span style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>#{order._id.slice(-8).toUpperCase()}</span></td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{order.user?.name || 'Deleted User'}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{order.user?.email}</div>
                      </td>
                      <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td style={{ fontWeight: 700 }}>{formatLKR(order.totalPrice)}</td>
                      <td>
                        {order.isPaid ? (
                          <span className="badge badge-delivered">✓ Paid</span>
                        ) : (
                          <span className="badge badge-cancelled">Unpaid</span>
                        )}
                      </td>
                      <td><span className={`badge ${badgeClass(order.status)}`}>{order.status}</span></td>
                      <td>
                        <select
                          value={order.status}
                          onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                          className="form-control"
                          style={{ padding: '4px 8px', fontSize: '0.8rem', minWidth: 120 }}
                          disabled={updatingId === order._id}
                        >
                          {STATUS_OPTIONS.map((s) => (
                            <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <Link to={`/orders/${order._id}`} className="btn btn-secondary btn-sm" target="_blank">View</Link>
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

export default OrdersPage;

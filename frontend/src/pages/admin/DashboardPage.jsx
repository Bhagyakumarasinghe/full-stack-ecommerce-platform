import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import Loader from '../../components/Loader';
import Message from '../../components/Message';
import AdminLayout from './AdminLayout';
import { getDashboardStats } from '../../services/adminService';
import { formatLKR } from '../../utils/currency';

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const PIE_COLORS = { pending: '#f59e0b', processing: '#06b6d4', shipped: '#3b82f6', delivered: '#10b981', cancelled: '#ef4444' };

const DashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await getDashboardStats();
        setStats(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load stats');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const chartData = stats?.monthlyRevenue?.map((d) => ({
    month: MONTH_NAMES[d._id.month - 1],
    revenue: +d.revenue.toFixed(2),
    orders: d.orders,
  })) || [];

  const pieData = stats?.orderStatusStats?.map((d) => ({
    name: d._id,
    value: d.count,
    color: PIE_COLORS[d._id] || '#94a3b8',
  })) || [];

  return (
    <AdminLayout>
      <h1 className="admin-page-title">📊 Dashboard</h1>

      {loading ? (
        <Loader />
      ) : error ? (
        <Message type="danger">{error}</Message>
      ) : (
        <>
          {/* Stats Cards */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon blue">👥</div>
              <div className="stat-info">
                <div className="stat-label">Total Users</div>
                <div className="stat-value">{stats.totalUsers.toLocaleString()}</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon yellow">📦</div>
              <div className="stat-info">
                <div className="stat-label">Total Products</div>
                <div className="stat-value">{stats.totalProducts.toLocaleString()}</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon red">🛒</div>
              <div className="stat-info">
                <div className="stat-label">Total Orders</div>
                <div className="stat-value">{stats.totalOrders.toLocaleString()}</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon green">💰</div>
              <div className="stat-info">
                <div className="stat-label">Total Revenue</div>
                <div className="stat-value">{formatLKR(stats.totalRevenue)}</div>
              </div>
            </div>
          </div>

          {/* Charts */}
          <div className="charts-grid">
            {/* Revenue Bar Chart */}
            <div className="chart-card">
              <h3>Monthly Revenue & Orders</h3>
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis yAxisId="left" tick={{ fontSize: 12 }} />
                    <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} />
                    <Tooltip formatter={(v, name) => [name === 'revenue' ? formatLKR(v) : v, name === 'revenue' ? 'Revenue' : 'Orders']} />
                    <Legend />
                    <Bar yAxisId="left" dataKey="revenue" fill="#2563eb" radius={[4, 4, 0, 0]} name="Revenue (USD)" />
                    <Bar yAxisId="right" dataKey="orders" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Orders" />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
                  No revenue data available yet
                </div>
              )}
            </div>

            {/* Order Status Pie */}
            <div className="chart-card">
              <h3>Order Status</h3>
              {pieData.length > 0 ? (
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                      {pieData.map((entry, idx) => (
                        <Cell key={idx} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
                  No order data yet
                </div>
              )}
            </div>
          </div>

          {/* Recent Orders */}
          <div className="chart-card" style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ marginBottom: 0 }}>Recent Orders</h3>
              <NavLink to="/admin/orders" className="btn btn-secondary btn-sm">View All</NavLink>
            </div>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {(stats.recentOrders || []).map((order) => (
                    <tr key={order._id}>
                      <td><span style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>#{order._id.slice(-8).toUpperCase()}</span></td>
                      <td>{order.user?.name || 'N/A'}</td>
                      <td style={{ fontWeight: 700 }}>{formatLKR(order.totalPrice)}</td>
                      <td><span className={`badge badge-${order.status}`}>{order.status}</span></td>
                      <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Top Products */}
          <div className="chart-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ marginBottom: 0 }}>Top Products</h3>
              <NavLink to="/admin/products" className="btn btn-secondary btn-sm">View All</NavLink>
            </div>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Rating</th>
                    <th>Reviews</th>
                  </tr>
                </thead>
                <tbody>
                  {(stats.topProducts || []).map((product) => (
                    <tr key={product._id}>
                      <td style={{ fontWeight: 600 }}>{product.name}</td>
                      <td>{product.category}</td>
                      <td>{formatLKR(product.price)}</td>
                      <td>⭐ {product.rating.toFixed(1)}</td>
                      <td>{product.numReviews}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </AdminLayout>
  );
};

export default DashboardPage;

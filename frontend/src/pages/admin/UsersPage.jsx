import React, { useState, useEffect } from 'react';
import Loader from '../../components/Loader';
import Message from '../../components/Message';
import AdminLayout from './AdminLayout';
import { getAdminUsers, deleteAdminUser, updateAdminUser } from '../../services/adminService';

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', email: '', role: 'user' });
  const [saving, setSaving] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const { data } = await getAdminUsers();
      setUsers(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete user "${name}"? This cannot be undone.`)) return;
    try {
      await deleteAdminUser(id);
      setSuccess(`User "${name}" deleted`);
      setUsers(users.filter((u) => u._id !== id));
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Delete failed');
    }
  };

  const startEdit = (user) => {
    setEditingUser(user._id);
    setEditForm({ name: user.name, email: user.email, role: user.role });
  };

  const handleEditSave = async (id) => {
    setSaving(true);
    try {
      await updateAdminUser(id, editForm);
      setUsers(users.map((u) => u._id === id ? { ...u, ...editForm } : u));
      setEditingUser(null);
      setSuccess('User updated!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout>
      <h1 className="admin-page-title">👥 Users</h1>

      {success && <Message type="success">{success}</Message>}
      {error && <Message type="danger">{error}</Message>}

      {loading ? (
        <Loader />
      ) : (
        <div className="orders-table-wrapper">
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id}>
                    {editingUser === user._id ? (
                      <>
                        <td>
                          <input
                            className="form-control"
                            value={editForm.name}
                            onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                            style={{ minWidth: 140 }}
                          />
                        </td>
                        <td>
                          <input
                            className="form-control"
                            type="email"
                            value={editForm.email}
                            onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                            style={{ minWidth: 180 }}
                          />
                        </td>
                        <td>
                          <select
                            className="form-control"
                            value={editForm.role}
                            onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}
                          >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                          </select>
                        </td>
                        <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                        <td>
                          <div style={{ display: 'flex', gap: 6 }}>
                            <button className="btn btn-success btn-sm" onClick={() => handleEditSave(user._id)} disabled={saving}>
                              {saving ? '...' : '✓ Save'}
                            </button>
                            <button className="btn btn-secondary btn-sm" onClick={() => setEditingUser(null)}>✕</button>
                          </div>
                        </td>
                      </>
                    ) : (
                      <>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                            <div style={{
                              width: 34, height: 34, borderRadius: '50%',
                              background: user.role === 'admin' ? 'var(--primary)' : 'var(--bg-alt)',
                              border: '1px solid var(--border)',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              fontWeight: 700, fontSize: '0.85rem',
                              color: user.role === 'admin' ? 'white' : 'var(--text)',
                              flexShrink: 0
                            }}>
                              {user.name.charAt(0).toUpperCase()}
                            </div>
                            <span style={{ fontWeight: 600 }}>{user.name}</span>
                          </div>
                        </td>
                        <td>{user.email}</td>
                        <td>
                          <span className={`badge ${user.role === 'admin' ? 'badge-admin' : 'badge-user'}`}>
                            {user.role === 'admin' ? '⚙️ Admin' : '👤 User'}
                          </span>
                        </td>
                        <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                        <td>
                          <div style={{ display: 'flex', gap: 6 }}>
                            <button className="btn btn-secondary btn-sm" onClick={() => startEdit(user)}>✏️ Edit</button>
                            {user.role !== 'admin' && (
                              <button className="btn btn-danger btn-sm" onClick={() => handleDelete(user._id, user.name)}>🗑️</button>
                            )}
                          </div>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default UsersPage;

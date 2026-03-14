import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateProfile } from '../services/authService';
import Message from '../components/Message';
import { InlineLoader } from '../components/Loader';

const ProfilePage = () => {
  const { userInfo, updateProfile: updateAuthProfile } = useAuth();
  const [form, setForm] = useState({
    name: userInfo?.name || '',
    email: userInfo?.email || '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');

    if (form.password && form.password !== form.confirmPassword) {
      return setError('Passwords do not match');
    }
    if (form.password && form.password.length < 6) {
      return setError('Password must be at least 6 characters');
    }

    setLoading(true);
    try {
      const updateData = { name: form.name, email: form.email };
      if (form.password) updateData.password = form.password;

      const { data } = await updateProfile(updateData);
      updateAuthProfile(data);
      setForm({ ...form, password: '', confirmPassword: '' });
      setSuccess('Profile updated successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container page-wrapper">
      <h1 className="page-title">My Profile</h1>

      <div className="profile-grid">
        {/* Profile Info Card */}
        <div className="card">
          <div className="profile-avatar">
            {userInfo?.name?.charAt(0).toUpperCase()}
          </div>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <h2 style={{ fontWeight: 700 }}>{userInfo?.name}</h2>
            <p style={{ color: 'var(--text-muted)' }}>{userInfo?.email}</p>
            <span className={`badge ${userInfo?.role === 'admin' ? 'badge-admin' : 'badge-user'}`} style={{ marginTop: 8 }}>
              {userInfo?.role === 'admin' ? '⚙️ Admin' : '👤 Customer'}
            </span>
          </div>
          <div className="divider" />

          {success && <Message type="success">{success}</Message>}
          {error && <Message type="danger">{error}</Message>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" name="name" className="form-control" value={form.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" name="email" className="form-control" value={form.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label className="form-label">New Password <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(leave blank to keep current)</span></label>
              <input type="password" name="password" className="form-control" placeholder="New password..." value={form.password} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Confirm New Password</label>
              <input type="password" name="confirmPassword" className="form-control" placeholder="Confirm new password..." value={form.confirmPassword} onChange={handleChange} />
            </div>
            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading ? <InlineLoader /> : 'Save Changes'}
            </button>
          </form>
        </div>

        {/* Account Stats */}
        <div>
          <div className="card">
            <h3 style={{ fontWeight: 700, marginBottom: 20 }}>Account Info</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                <span style={{ color: 'var(--text-muted)' }}>Account Type</span>
                <span className={`badge ${userInfo?.role === 'admin' ? 'badge-admin' : 'badge-user'}`}>{userInfo?.role}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                <span style={{ color: 'var(--text-muted)' }}>Email</span>
                <span style={{ fontWeight: 600 }}>{userInfo?.email}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;

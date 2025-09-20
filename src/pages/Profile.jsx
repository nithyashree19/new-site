import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Profile.css';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Get user data from localStorage
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        setFormData({
          name: parsedUser.name || '',
          email: parsedUser.email || '',
          phone: parsedUser.phone || '',
          address: parsedUser.address || ''
        });
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      // Update user data in localStorage
      const updatedUser = { ...user, ...formData };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      // Update in users list
      const users = JSON.parse(localStorage.getItem('sdq_users') || '[]');
      const updatedUsers = users.map(u => 
        u.id === user.id ? { ...u, ...formData } : u
      );
      localStorage.setItem('sdq_users', JSON.stringify(updatedUsers));
      
      setUser(updatedUser);
      setIsEditing(false);
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user.name || '',
      email: user.email || '',
      phone: user.phone || '',
      address: user.address || ''
    });
    setIsEditing(false);
  };

  if (!user) {
    return (
      <div className="profile-page">
        <div className="profile-container">
          <div className="profile-card">
            <h2>Please log in to view your profile</h2>
            <Link to="/login" className="btn primary">Login</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-header">
          <div className="user-avatar-large">
            <img 
              src={`https://ui-avatars.com/api/?name=${user.name}&background=007bff&color=fff&size=120`}
              alt={user.name}
              className="avatar-img"
            />
          </div>
          <div className="user-details">
            <h1>{user.name}</h1>
            <p className="user-email">{user.email}</p>
            <span className={`user-role ${user.role}`}>{user.role.toUpperCase()}</span>
          </div>
          <div className="profile-actions">
            {!isEditing ? (
              <button className="btn edit-btn" onClick={() => setIsEditing(true)}>
                ✏️ Edit Profile
              </button>
            ) : (
              <div className="edit-actions">
                <button 
                  className="btn save-btn" 
                  onClick={handleSave}
                  disabled={loading}
                >
                  {loading ? 'Saving...' : '💾 Save'}
                </button>
                <button className="btn cancel-btn" onClick={handleCancel}>
                  ❌ Cancel
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="profile-content">
          <div className="profile-info-card">
            <h3>Profile Information</h3>
            <div className="profile-form">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="form-input"
                  />
                ) : (
                  <div className="form-display">{user.name}</div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <div className="form-display">{user.email}</div>
                <small className="form-note">Email cannot be changed</small>
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                {isEditing ? (
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                    className="form-input"
                  />
                ) : (
                  <div className="form-display">{user.phone || 'Not provided'}</div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="address">Address</label>
                {isEditing ? (
                  <textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Enter your address"
                    className="form-input"
                    rows="3"
                  />
                ) : (
                  <div className="form-display">{user.address || 'Not provided'}</div>
                )}
              </div>
            </div>
          </div>

          <div className="profile-stats-card">
            <h3>Account Stats</h3>
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-icon">📅</div>
                <div className="stat-content">
                  <div className="stat-label">Member Since</div>
                  <div className="stat-value">
                    {new Date(user.joinDate || Date.now()).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </div>
                </div>
              </div>

              <div className="stat-item">
                <div className="stat-icon">📦</div>
                <div className="stat-content">
                  <div className="stat-label">Total Orders</div>
                  <div className="stat-value">0</div>
                </div>
              </div>

              <div className="stat-item">
                <div className="stat-icon">⭐</div>
                <div className="stat-content">
                  <div className="stat-label">Status</div>
                  <div className="stat-value">{user.status || 'Active'}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="quick-actions">
          <Link to="/orders" className="action-card">
            <div className="action-icon">📦</div>
            <div className="action-content">
              <h4>My Orders</h4>
              <p>View your order history and track shipments</p>
            </div>
            <div className="action-arrow">→</div>
          </Link>

          <Link to="/products" className="action-card">
            <div className="action-icon">🛍️</div>
            <div className="action-content">
              <h4>Shop Products</h4>
              <p>Browse our electronics catalog</p>
            </div>
            <div className="action-arrow">→</div>
          </Link>

          {user.role === 'admin' && (
            <Link to="/admin" className="action-card admin">
              <div className="action-icon">⚙️</div>
              <div className="action-content">
                <h4>Admin Panel</h4>
                <p>Manage products, orders, and users</p>
              </div>
              <div className="action-arrow">→</div>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;

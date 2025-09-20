import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Get the redirect path or default to home
  const from = location.state?.from?.pathname || '/';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const user = await login(formData.email, formData.password);
      
      // Redirect based on user role
      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate(from);
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Demo account filler functions
  const fillDemoAccount = (type) => {
    if (type === 'admin') {
      setFormData({
        email: 'admin@sdqelectronics.com',
        password: 'admin123'
      });
    } else {
      setFormData({
        email: 'john@example.com',
        password: 'user123'
      });
    }
    setError('');
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <Link to="/" className="back-link">← Back to Store</Link>
          <div className="logo-section">
            <h1>SDQ Electronics</h1>
            <p>Sign in to your account</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {error && (
            <div className="error-message">
              <span className="error-icon">⚠️</span>
              {error}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              disabled={isLoading}
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-input">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                disabled={isLoading}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                disabled={isLoading}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>

          <button 
            type="submit" 
            className="login-btn"
            disabled={isLoading || !formData.email || !formData.password}
          >
            {isLoading ? (
              <>
                <span className="spinner"></span>
                Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </button>

          <div className="form-footer">
            <p>Don't have an account? <Link to="/register">Create one</Link></p>
            <Link to="/forgot-password" className="forgot-link">Forgot Password?</Link>
          </div>
        </form>

        {/* Demo Accounts Section */}
        <div className="demo-section">
          <h3>🚀 Quick Demo Access</h3>
          <p>Try our platform with these demo accounts:</p>
          
          <div className="demo-buttons">
            <button 
              type="button"
              className="demo-btn admin"
              onClick={() => fillDemoAccount('admin')}
              disabled={isLoading}
            >
              <span className="demo-icon">🔧</span>
              <div className="demo-content">
                <strong>Admin Demo</strong>
                <small>Full admin access</small>
              </div>
            </button>
            
            <button 
              type="button"
              className="demo-btn user"
              onClick={() => fillDemoAccount('user')}
              disabled={isLoading}
            >
              <span className="demo-icon">👤</span>
              <div className="demo-content">
                <strong>User Demo</strong>
                <small>Customer access</small>
              </div>
            </button>
          </div>
          
          <div className="demo-credentials">
            <div className="credential-item">
              <strong>Admin:</strong> admin@sdqelectronics.com / admin123
            </div>
            <div className="credential-item">
              <strong>User:</strong> john@example.com / user123
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="login-features">
          <div className="feature-item">
            <span className="feature-icon">🔒</span>
            <span>Secure Login</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">⚡</span>
            <span>Fast Access</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">📱</span>
            <span>Mobile Ready</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

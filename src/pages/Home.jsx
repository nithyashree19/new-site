import React, { useState, useEffect, useRef } from 'react';
import './Home.css';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [stats, setStats] = useState({
    totalProducts: 0,
    categories: 0,
    inStock: 0
  });

  // Get user from localStorage or context (if you have auth)
  const [user, setUser] = useState(null);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const profileDropdownRef = useRef(null);

  useEffect(() => {
    // Check if user is logged in (replace with your auth logic)
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('user');
      }
    }

    // Get featured products (first 4 products)
    setFeaturedProducts(products.slice(0, 4));

    // Calculate stats
    const categories = new Set(products.map(p => p.category)).size;
    setStats({
      totalProducts: products.length,
      categories: categories,
      inStock: products.filter(p => (p.stock || 0) > 0).length
    });
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target)) {
        setShowProfileDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    setShowProfileDropdown(false);
    // Optionally redirect to home
    window.location.reload();
  };

  const getUserInitials = (name) => {
    return name ? name.split(' ').map(n => n[0]).join('').toUpperCase() : 'U';
  };

  return (
    <div className="container home-page">
      {/* Profile Icon - Fixed Position */}
      <div className="profile-icon-container" ref={profileDropdownRef}>
        <button 
          className={`profile-icon ${user ? 'logged-in' : 'guest'}`}
          onClick={() => setShowProfileDropdown(!showProfileDropdown)}
          title={user ? `${user.name} (${user.role})` : 'Login / Register'}
        >
          {user ? (
            <div className="user-avatar">
              <img 
                src={`https://ui-avatars.com/api/?name=${user.name}&background=007bff&color=fff&size=40`}
                alt={user.name}
                className="avatar-img"
              />
              <span className="user-initials">{getUserInitials(user.name)}</span>
            </div>
          ) : (
            <div className="guest-icon">
              👤
            </div>
          )}
        </button>

        {/* Profile Dropdown */}
        {showProfileDropdown && (
          <div className="profile-dropdown">
            {user ? (
              <>
                <div className="dropdown-header">
                  <div className="user-info">
                    <strong>{user.name}</strong>
                    <span className="user-role">{user.role.toUpperCase()}</span>
                  </div>
                </div>
                <div className="dropdown-divider"></div>
                <div className="dropdown-menu">
                  <Link to="/profile" className="dropdown-item" onClick={() => setShowProfileDropdown(false)}>
                    👤 My Profile
                  </Link>
                  <Link to="/orders" className="dropdown-item" onClick={() => setShowProfileDropdown(false)}>
                    📦 My Orders
                  </Link>
                  {user.role === 'admin' && (
                    <Link to="/admin" className="dropdown-item admin-link" onClick={() => setShowProfileDropdown(false)}>
                      ⚙️ Admin Panel
                    </Link>
                  )}
                  <div className="dropdown-divider"></div>
                  <button className="dropdown-item logout-btn" onClick={handleLogout}>
                    🚪 Logout
                  </button>
                </div>
              </>
            ) : (
              <div className="dropdown-menu">
                <Link to="/login" className="dropdown-item login-link" onClick={() => setShowProfileDropdown(false)}>
                  🔑 Login
                </Link>
                <Link to="/register" className="dropdown-item register-link" onClick={() => setShowProfileDropdown(false)}>
                  📝 Register
                </Link>
              </div>
            )}
          </div>
        )}
      </div>

      <section className="hero-block">
        <div className="hero-content">
          <h1>SDQ Electronics</h1>
          <p className="lead">Your one-stop platform for precision test gear, embedded development boards and maker essentials.</p>
          <div className="actions">
            <Link to="/products" className="btn">Browse Products</Link>
            <Link to="/cart" className="btn secondary">View Cart</Link>
          </div>
          <p className="mini-note">Fast shipping across India • GST Invoices • Secure Payments</p>
        </div>
        <div className="hero-accent" aria-hidden="true" />
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stat-item">
          <div className="stat-number">{stats.totalProducts}+</div>
          <div className="stat-label">Products</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{stats.categories}</div>
          <div className="stat-label">Categories</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{stats.inStock}</div>
          <div className="stat-label">In Stock</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">24/7</div>
          <div className="stat-label">Support</div>
        </div>
      </section>

      <section className="features" aria-label="Key platform features">
        <div className="feature">
          <div className="icon">⚡</div>
          <h3>Quality Components</h3>
          <p>Curated boards, sensors & ICs sourced from trusted suppliers.</p>
        </div>
        <div className="feature">
          <div className="icon">📦</div>
          <h3>Fast Dispatch</h3>
          <p>Same or next business day packing on most in‑stock items.</p>
        </div>
        <div className="feature">
          <div className="icon">🧾</div>
          <h3>GST Compliant</h3>
          <p>Automatic GST invoice generation for business purchases.</p>
        </div>
        <div className="feature">
          <div className="icon">🔧</div>
          <h3>Maker Friendly</h3>
          <p>Great for prototypes, labs, academic & hobby electronics.</p>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-products" aria-labelledby="featured-title">
        <div className="section-header">
          <h2 id="featured-title">Featured Products</h2>
          <Link to="/products" className="view-all-link">View All →</Link>
        </div>
        <div className="products-grid">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Categories Quick Access */}
      <section className="categories-section" aria-labelledby="categories-title">
        <h2 id="categories-title">Shop by Category</h2>
        <div className="categories-grid">
          <Link to="/products?category=test-equipment" className="category-card">
            <div className="category-icon">🔍</div>
            <h3>Test Equipment</h3>
            <p>Multimeters, Oscilloscopes, Logic Analyzers</p>
          </Link>
          <Link to="/products?category=microcontrollers" className="category-card">
            <div className="category-icon">🖥️</div>
            <h3>Microcontrollers</h3>
            <p>Arduino, ESP32, STM32 Boards</p>
          </Link>
          <Link to="/products?category=development-boards" className="category-card">
            <div className="category-icon">⚙️</div>
            <h3>Development Boards</h3>
            <p>Raspberry Pi, FPGA, Evaluation Kits</p>
          </Link>
          <Link to="/products?category=power-supplies" className="category-card">
            <div className="category-icon">🔌</div>
            <h3>Power Supplies</h3>
            <p>DC-DC, Linear, Switching Supplies</p>
          </Link>
          <Link to="/products?category=soldering" className="category-card">
            <div className="category-icon">🔥</div>
            <h3>Soldering Tools</h3>
            <p>Stations, Irons, Hot Air Guns</p>
          </Link>
          <Link to="/products?category=components" className="category-card">
            <div className="category-icon">🔧</div>
            <h3>Components</h3>
            <p>Breadboards, Jumpers, Connectors</p>
          </Link>
        </div>
      </section>

      <section className="highlight" aria-labelledby="highlight-title">
        <div className="highlight-inner">
          <div className="copy">
            <h2 id="highlight-title">Jump into the Catalog</h2>
            <p>Explore microcontroller dev boards, test equipment, passives and more. Build, measure and iterate faster.</p>
            <Link to="/products" className="btn small">Explore Products →</Link>
          </div>
          <ul className="bullets" aria-label="Product categories">
            <li>Dev Boards</li>
            <li>Power Modules</li>
            <li>Sensors</li>
            <li>Test Gear</li>
            <li>Connectors</li>
            <li>Displays</li>
          </ul>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="newsletter-content">
          <h3>Stay Updated</h3>
          <p>Get notified about new products, deals, and electronics tips.</p>
          <form className="newsletter-form">
            <input 
              type="email" 
              placeholder="Enter your email"
              className="newsletter-input"
            />
            <button type="submit" className="btn newsletter-btn">
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <section className="cta-strip" aria-label="Final call to action">
        <p>Ready to prototype something amazing?</p>
        <Link to="/products" className="btn emph">Start Browsing</Link>
      </section>
    </div>
  );
};

export default Home;

import React, { useState, useEffect } from 'react';
import './Admin.css';
import ProductsManager from '../components/admin/ProductsManager';
import OrdersManager from '../components/admin/OrdersManager';
import UsersManager from '../components/admin/UsersManager';
import Dashboard from '../components/admin/Dashboard';
import Settings from '../components/admin/Settings';
import Analytics from '../components/admin/Analytics';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState([]);
  const [adminStats, setAdminStats] = useState({
    lowStockCount: 0,
    pendingOrders: 0,
    newUsers: 0,
    totalRevenue: 0
  });
  
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  // Check authentication and admin role
  useEffect(() => {
    const checkAuth = async () => {
      // Simulate loading time
      await new Promise(resolve => setTimeout(resolve, 500));
      
      if (!user) {
        navigate('/login');
        return;
      }
      
      if (!isAdmin) {
        navigate('/');
        return;
      }
      
      // Load admin stats and notifications
      loadAdminData();
      setLoading(false);
    };

    checkAuth();
  }, [user, isAdmin, navigate]);

  // Load admin dashboard data
  const loadAdminData = () => {
    // Simulate fetching admin data
    setAdminStats({
      lowStockCount: 8,
      pendingOrders: 15,
      newUsers: 23,
      totalRevenue: 45678.90
    });

    setNotifications([
      { id: 1, type: 'warning', message: '8 products are low on stock', time: '2 hours ago' },
      { id: 2, type: 'info', message: '15 new orders received', time: '4 hours ago' },
      { id: 3, type: 'success', message: 'Monthly sales target achieved', time: '1 day ago' }
    ]);
  };

  // Handle logout with confirmation
  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
      navigate('/');
    }
  };

  // Admin navigation tabs with enhanced features
  const tabs = [
    { 
      id: 'dashboard', 
      label: 'Dashboard', 
      icon: '📊',
      description: 'Overview & Analytics',
      badge: null
    },
    { 
      id: 'products', 
      label: 'Products', 
      icon: '📦',
      description: 'Inventory Management',
      badge: adminStats.lowStockCount > 0 ? adminStats.lowStockCount : null
    },
    { 
      id: 'orders', 
      label: 'Orders', 
      icon: '🛒',
      description: 'Order Processing',
      badge: adminStats.pendingOrders > 0 ? adminStats.pendingOrders : null
    },
    { 
      id: 'users', 
      label: 'Users', 
      icon: '👥',
      description: 'User Management',
      badge: adminStats.newUsers > 0 ? `+${adminStats.newUsers}` : null
    },
    { 
      id: 'analytics', 
      label: 'Analytics', 
      icon: '📈',
      description: 'Sales & Reports',
      badge: null
    },
    { 
      id: 'settings', 
      label: 'Settings', 
      icon: '⚙️',
      description: 'Store Configuration',
      badge: null
    }
  ];

  // Render active component with error boundary
  const renderActiveComponent = () => {
    try {
      switch (activeTab) {
        case 'dashboard':
          return <Dashboard stats={adminStats} notifications={notifications} />;
        case 'products':
          return <ProductsManager />;
        case 'orders':
          return <OrdersManager />;
        case 'users':
          return <UsersManager />;
        case 'analytics':
          return <Analytics />;
        case 'settings':
          return <Settings />;
        default:
          return <Dashboard stats={adminStats} notifications={notifications} />;
      }
    } catch (error) {
      console.error('Error rendering component:', error);
      return (
        <div className="error-component">
          <h3>⚠️ Component Error</h3>
          <p>Failed to load {activeTab} section. Please refresh the page.</p>
          <button onClick={() => window.location.reload()} className="retry-btn">
            Refresh Page
          </button>
        </div>
      );
    }
  };

  // Show loading screen
  if (loading) {
    return (
      <div className="admin-loading">
        <div className="loading-spinner"></div>
        <h3>Loading Admin Panel...</h3>
        <p>Setting up your dashboard</p>
      </div>
    );
  }

  // Access denied for non-admin users
  if (!user || !isAdmin) {
    return (
      <div className="admin-unauthorized">
        <div className="unauthorized-content">
          <div className="unauthorized-icon">🚫</div>
          <h2>Access Denied</h2>
          <p>You don't have permission to access the admin panel.</p>
          <p>Admin privileges required.</p>
          <div className="unauthorized-actions">
            <Link to="/" className="btn secondary">Back to Store</Link>
            <Link to="/login" className="btn primary">Login as Admin</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`admin-panel ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      {/* Admin Header */}
      <header className="admin-header">
        <div className="admin-header-content">
          <div className="header-left">
            <button 
              className="sidebar-toggle"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              title={sidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
            >
              {sidebarCollapsed ? '▶️' : '◀️'}
            </button>
            <h1>📱 SDQ Electronics Admin</h1>
          </div>
          
          <div className="admin-header-actions">
            <div className="notifications-dropdown">
              <button className="notification-btn" title="Notifications">
                🔔
                {notifications.length > 0 && (
                  <span className="notification-count">{notifications.length}</span>
                )}
              </button>
            </div>
            
            <div className="admin-user-info">
              <img 
                src={`https://ui-avatars.com/api/?name=${user.name}&background=007bff&color=fff&size=32`}
                alt={user.name}
                className="user-avatar"
              />
              <div className="user-details">
                <span className="admin-user">Welcome, {user.name}</span>
                <span className="user-role">Administrator</span>
              </div>
            </div>
            
            <div className="header-actions">
              <Link to="/" className="view-store-btn" title="View Store">
                🏪 Store
              </Link>
              <button className="logout-btn" onClick={handleLogout} title="Logout">
                🚪 Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="admin-layout">
        {/* Enhanced Sidebar */}
        <nav className={`admin-sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
          <div className="sidebar-header">
            {!sidebarCollapsed && (
              <>
                <h3>Admin Panel</h3>
                <p>Manage your store</p>
              </>
            )}
          </div>
          
          <div className="admin-nav">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`admin-nav-item ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
                title={sidebarCollapsed ? tab.label : ''}
              >
                <div className="nav-item-content">
                  <span className="nav-icon">{tab.icon}</span>
                  {!sidebarCollapsed && (
                    <div className="nav-text">
                      <span className="nav-label">{tab.label}</span>
                      <span className="nav-description">{tab.description}</span>
                    </div>
                  )}
                  {tab.badge && (
                    <span className="nav-badge">{tab.badge}</span>
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Quick Stats in Sidebar */}
          {!sidebarCollapsed && (
            <div className="sidebar-stats">
              <h4>Quick Stats</h4>
              <div className="quick-stat">
                <span className="stat-icon">💰</span>
                <div>
                  <div className="stat-value">${adminStats.totalRevenue.toLocaleString()}</div>
                  <div className="stat-label">Total Revenue</div>
                </div>
              </div>
              <div className="quick-stat">
                <span className="stat-icon">📦</span>
                <div>
                  <div className="stat-value">{adminStats.lowStockCount}</div>
                  <div className="stat-label">Low Stock Items</div>
                </div>
              </div>
            </div>
          )}

          {/* Admin Footer */}
          {!sidebarCollapsed && (
            <div className="sidebar-footer">
              <p>SDQ Electronics</p>
              <p>Admin v2.1</p>
            </div>
          )}
        </nav>

        {/* Main Content Area */}
        <main className="admin-main">
          {/* Breadcrumb */}
          <div className="admin-breadcrumb">
            <span>Admin</span>
            <span className="breadcrumb-separator">›</span>
            <span className="breadcrumb-current">
              {tabs.find(tab => tab.id === activeTab)?.label || 'Dashboard'}
            </span>
          </div>

          {/* Active Component */}
          <div className="admin-content">
            {renderActiveComponent()}
          </div>
        </main>
      </div>

      {/* Floating Action Button for Quick Actions */}
      <div className="admin-fab">
        <button className="fab-main" title="Quick Actions">
          ⚡
        </button>
        <div className="fab-menu">
          <button onClick={() => setActiveTab('products')} title="Add Product">📦</button>
          <button onClick={() => setActiveTab('orders')} title="View Orders">🛒</button>
          <button onClick={() => setActiveTab('analytics')} title="Analytics">📈</button>
        </div>
      </div>

      {/* Keyboard Shortcuts Info */}
      <div className="keyboard-shortcuts" style={{ display: 'none' }}>
        <div className="shortcuts-content">
          <h3>Keyboard Shortcuts</h3>
          <ul>
            <li><kbd>Ctrl</kbd> + <kbd>1</kbd> - Dashboard</li>
            <li><kbd>Ctrl</kbd> + <kbd>2</kbd> - Products</li>
            <li><kbd>Ctrl</kbd> + <kbd>3</kbd> - Orders</li>
            <li><kbd>Ctrl</kbd> + <kbd>4</kbd> - Users</li>
            <li><kbd>Ctrl</kbd> + <kbd>S</kbd> - Settings</li>
            <li><kbd>Ctrl</kbd> + <kbd>L</kbd> - Logout</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

// Keyboard shortcuts handler
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey) {
    switch (e.key) {
      case '1':
        e.preventDefault();
        // Navigate to dashboard
        break;
      case '2':
        e.preventDefault();
        // Navigate to products
        break;
      case '3':
        e.preventDefault();
        // Navigate to orders
        break;
      case '4':
        e.preventDefault();
        // Navigate to users
        break;
      case 's':
        e.preventDefault();
        // Navigate to settings
        break;
      case 'l':
        e.preventDefault();
        // Logout
        break;
    }
  }
});

export default Admin;

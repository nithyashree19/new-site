import React, { useState, useEffect } from 'react';
import { products } from '../../data/products';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalRevenue: 0,
    lowStockProducts: 0,
    recentOrders: [],
    pendingOrders: 0,
    todayOrders: 0,
    thisMonthRevenue: 0,
    newUsersThisMonth: 0
  });

  const [refreshTime, setRefreshTime] = useState(new Date());

  useEffect(() => {
    calculateStats();
    
    // Auto-refresh every 30 seconds
    const interval = setInterval(() => {
      setRefreshTime(new Date());
      calculateStats();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const calculateStats = () => {
    // Get data from localStorage
    const savedOrders = JSON.parse(localStorage.getItem('sdq_orders') || '[]');
    const savedUsers = JSON.parse(localStorage.getItem('sdq_users') || '[]');
    const savedCart = JSON.parse(localStorage.getItem('sdq_cart') || '[]');

    // Products stats
    const totalProducts = products.length;
    const lowStockProducts = products.filter(p => (p.stock || 0) < 10).length;

    // Orders stats
    const totalOrders = savedOrders.length;
    const pendingOrders = savedOrders.filter(order => order.status === 'pending').length;
    
    // Today's orders
    const today = new Date().toDateString();
    const todayOrders = savedOrders.filter(order => 
      new Date(order.date).toDateString() === today
    ).length;

    // Revenue calculations in INR
    const totalRevenue = savedOrders
      .filter(order => order.status !== 'cancelled')
      .reduce((sum, order) => sum + (order.amount || 0), 0);

    // This month's revenue
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const thisMonthRevenue = savedOrders
      .filter(order => {
        if (!order.date) return false;
        const orderDate = new Date(order.date);
        return orderDate.getMonth() === currentMonth && 
               orderDate.getFullYear() === currentYear &&
               order.status !== 'cancelled';
      })
      .reduce((sum, order) => sum + (order.amount || 0), 0);

    // Users stats
    const activeUsers = savedUsers.filter(user => user.status === 'active').length;
    
    // New users this month
    const newUsersThisMonth = savedUsers.filter(user => {
      if (!user.joinDate) return false;
      const joinDate = new Date(user.joinDate);
      return joinDate.getMonth() === currentMonth && 
             joinDate.getFullYear() === currentYear;
    }).length;

    // Recent orders (last 5)
    const recentOrders = savedOrders
      .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0))
      .slice(0, 5);

    // If no real orders exist, show sample data to demonstrate
    const displayOrders = recentOrders.length > 0 ? recentOrders : [
      {
        id: 'SAMPLE-001',
        customer: 'Sample Customer',
        amount: 2999,
        status: 'pending',
        date: new Date().toISOString(),
        note: 'This is sample data - real orders will appear here'
      }
    ];

    setStats({
      totalProducts,
      totalOrders: totalOrders || 0,
      totalUsers: activeUsers || 3, // Default users from AuthContext
      totalRevenue: totalRevenue || 0,
      lowStockProducts,
      recentOrders: displayOrders,
      pendingOrders: pendingOrders || 0,
      todayOrders: todayOrders || 0,
      thisMonthRevenue: thisMonthRevenue || 0,
      newUsersThisMonth: newUsersThisMonth || 0
    });
  };

  // Format currency to Indian Rupees
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Handle quick actions
  const handleViewLowStock = () => {
    // Navigate to products tab
    const event = new CustomEvent('adminTabChange', { detail: 'products' });
    window.dispatchEvent(event);
  };

  const handleViewOrders = () => {
    // Navigate to orders tab
    const event = new CustomEvent('adminTabChange', { detail: 'orders' });
    window.dispatchEvent(event);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="header-content">
          <h2>📊 Dashboard Overview</h2>
          <p>Welcome to your SDQ Electronics admin panel</p>
        </div>
        <div className="header-meta">
          <span className="last-updated">
            Last updated: {refreshTime.toLocaleTimeString('en-IN')}
          </span>
          <button 
            className="refresh-btn"
            onClick={calculateStats}
            title="Refresh data"
          >
            🔄
          </button>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card revenue">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>{formatCurrency(stats.totalRevenue)}</h3>
            <p>Total Revenue</p>
            <span className="stat-detail">
              This month: {formatCurrency(stats.thisMonthRevenue)}
            </span>
          </div>
          {stats.thisMonthRevenue > 0 && (
            <div className="stat-trend positive">
              +{((stats.thisMonthRevenue / (stats.totalRevenue || 1)) * 100).toFixed(1)}%
            </div>
          )}
        </div>

        <div className="stat-card orders">
          <div className="stat-icon">🛒</div>
          <div className="stat-content">
            <h3>{stats.totalOrders}</h3>
            <p>Total Orders</p>
            <span className="stat-detail">
              Today: {stats.todayOrders} orders
            </span>
          </div>
          {stats.pendingOrders > 0 && (
            <div className="stat-alert">
              {stats.pendingOrders} pending
            </div>
          )}
        </div>

        <div className="stat-card products">
          <div className="stat-icon">📦</div>
          <div className="stat-content">
            <h3>{stats.totalProducts}</h3>
            <p>Total Products</p>
            <span className="stat-detail">
              In stock: {stats.totalProducts - stats.lowStockProducts}
            </span>
          </div>
          {stats.lowStockProducts > 0 && (
            <div className="stat-alert warning">
              {stats.lowStockProducts} low stock
            </div>
          )}
        </div>

        <div className="stat-card users">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>{stats.totalUsers}</h3>
            <p>Active Users</p>
            <span className="stat-detail">
              New this month: {stats.newUsersThisMonth}
            </span>
          </div>
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="dashboard-content">
        <div className="dashboard-section">
          {/* Low Stock Alert */}
          <div className="section-card alert-card">
            <div className="card-header">
              <h3>⚠️ Low Stock Alert</h3>
              <span className="alert-count">{stats.lowStockProducts}</span>
            </div>
            <div className="card-content">
              {stats.lowStockProducts > 0 ? (
                <>
                  <p>{stats.lowStockProducts} products are running low on stock and need immediate attention.</p>
                  <div className="low-stock-list">
                    {products
                      .filter(p => (p.stock || 0) < 10)
                      .slice(0, 3)
                      .map(product => (
                        <div key={product.id} className="low-stock-item">
                          <span className="product-name">{product.name}</span>
                          <span className="stock-count">{product.stock || 0} left</span>
                        </div>
                      ))
                    }
                  </div>
                </>
              ) : (
                <p>✅ All products are well-stocked!</p>
              )}
              <button className="action-btn" onClick={handleViewLowStock}>
                Manage Products
              </button>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="section-card">
            <div className="card-header">
              <h3>📈 Recent Activity</h3>
              <span className="view-all" onClick={handleViewOrders}>View All</span>
            </div>
            <div className="card-content">
              <div className="recent-orders">
                {stats.recentOrders.map(order => (
                  <div key={order.id} className="order-item">
                    <div className="order-info">
                      <span className="order-id">{order.id}</span>
                      <span className="order-customer">{order.customer}</span>
                      <span className="order-date">{formatDate(order.date)}</span>
                      {order.note && (
                        <span className="order-note">{order.note}</span>
                      )}
                    </div>
                    <div className="order-details">
                      <span className="order-amount">{formatCurrency(order.amount || 0)}</span>
                      <span className={`order-status ${order.status}`}>
                        {order.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Performance Summary */}
        <div className="dashboard-section">
          <div className="section-card performance-card">
            <h3>📊 Performance Summary</h3>
            <div className="performance-grid">
              <div className="perf-item">
                <span className="perf-label">Average Order Value</span>
                <span className="perf-value">
                  {formatCurrency(stats.totalOrders > 0 ? stats.totalRevenue / stats.totalOrders : 0)}
                </span>
              </div>
              <div className="perf-item">
                <span className="perf-label">Products in Stock</span>
                <span className="perf-value">
                  {((stats.totalProducts - stats.lowStockProducts) / stats.totalProducts * 100).toFixed(1)}%
                </span>
              </div>
              <div className="perf-item">
                <span className="perf-label">Order Fulfillment</span>
                <span className="perf-value">
                  {stats.totalOrders > 0 ? 
                    ((stats.totalOrders - stats.pendingOrders) / stats.totalOrders * 100).toFixed(1) : 100
                  }%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="dashboard-section">
          <div className="section-card quick-actions">
            <h3>⚡ Quick Actions</h3>
            <div className="actions-grid">
              <button className="quick-action-btn" onClick={handleViewLowStock}>
                📦 Manage Products
              </button>
              <button className="quick-action-btn" onClick={handleViewOrders}>
                🛒 View Orders
              </button>
              <button className="quick-action-btn" onClick={() => {
                const event = new CustomEvent('adminTabChange', { detail: 'users' });
                window.dispatchEvent(event);
              }}>
                👥 Manage Users
              </button>
              <button className="quick-action-btn" onClick={() => {
                const event = new CustomEvent('adminTabChange', { detail: 'analytics' });
                window.dispatchEvent(event);
              }}>
                📊 View Analytics
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
  
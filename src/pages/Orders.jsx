import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Orders.css';

const Orders = () => {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    // Get user data
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);

        // Get orders for this user (mock data for now)
        const allOrders = JSON.parse(localStorage.getItem('sdq_orders') || '[]');
        const userOrders = allOrders.filter(order => 
          order.customerEmail === parsedUser.email
        );
        setOrders(userOrders);
        setFilteredOrders(userOrders);
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    }
  }, []);

  useEffect(() => {
    // Filter orders based on status
    if (statusFilter === 'all') {
      setFilteredOrders(orders);
    } else {
      setFilteredOrders(orders.filter(order => order.status === statusFilter));
    }
  }, [orders, statusFilter]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#ffc107';
      case 'shipped': return '#17a2b8';
      case 'delivered': return '#28a745';
      case 'cancelled': return '#dc3545';
      default: return '#6c757d';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  if (!user) {
    return (
      <div className="orders-page">
        <div className="orders-container">
          <div className="orders-card">
            <h2>Please log in to view your orders</h2>
            <Link to="/login" className="btn primary">Login</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="orders-container">
        <div className="orders-header">
          <h1>My Orders</h1>
          <div className="orders-filters">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="status-filter"
            >
              <option value="all">All Orders</option>
              <option value="pending">Pending</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="empty-orders">
            <div className="empty-icon">📦</div>
            <h3>
              {statusFilter === 'all' 
                ? "You haven't placed any orders yet" 
                : `No ${statusFilter} orders found`
              }
            </h3>
            <p>Browse our products and place your first order!</p>
            <Link to="/products" className="btn primary">Shop Now</Link>
          </div>
        ) : (
          <div className="orders-list">
            {filteredOrders.map(order => (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <div className="order-info">
                    <div className="order-id">#{order.id}</div>
                    <div className="order-date">Ordered on {formatDate(order.date)}</div>
                  </div>
                  <div className="order-status">
                    <span 
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(order.status) }}
                    >
                      {order.status.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="order-content">
                  <div className="order-items">
                    <h4>Items ({order.items?.length || 1})</h4>
                    {order.items && order.items.length > 0 ? (
                      order.items.map((item, index) => (
                        <div key={index} className="order-item">
                          <div className="item-details">
                            <div className="item-name">{item.name}</div>
                            <div className="item-qty">Qty: {item.qty}</div>
                          </div>
                          <div className="item-price">
                            {formatCurrency(item.price)}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="order-item">
                        <div className="item-details">
                          <div className="item-name">Order Items</div>
                          <div className="item-qty">Multiple items</div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="order-summary">
                    <div className="order-total">
                      <strong>Total: {formatCurrency(order.amount)}</strong>
                    </div>
                    {order.shippingAddress && (
                      <div className="shipping-address">
                        <strong>Shipping to:</strong>
                        <div>{order.shippingAddress}</div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="order-actions">
                  {order.status === 'delivered' && (
                    <button className="btn secondary">Write Review</button>
                  )}
                  {order.status === 'pending' && (
                    <button className="btn danger">Cancel Order</button>
                  )}
                  {(order.status === 'shipped' || order.status === 'delivered') && (
                    <button className="btn primary">Track Order</button>
                  )}
                  <button className="btn secondary">View Details</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;

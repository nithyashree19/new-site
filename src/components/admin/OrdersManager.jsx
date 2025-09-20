import React, { useState, useEffect } from 'react';

const OrdersManager = () => {
  // Default sample orders
  const defaultOrders = [
    { 
      id: 'ORD-001', 
      customer: 'John Doe', 
      customerEmail: 'john@example.com',
      amount: 299.99, 
      status: 'pending', 
      date: '2025-09-19',
      items: [
        { name: 'Digital Multimeter', qty: 1, price: 149.99 },
        { name: 'Arduino Nano', qty: 3, price: 50.00 }
      ],
      shippingAddress: '123 Main St, Tech City, India',
      paymentMethod: 'Credit Card'
    },
    { 
      id: 'ORD-002', 
      customer: 'Jane Smith', 
      customerEmail: 'jane@example.com',
      amount: 149.50, 
      status: 'shipped', 
      date: '2025-09-18',
      items: [
        { name: 'Breadboard Kit', qty: 6, price: 149.50 }
      ],
      shippingAddress: '456 Electronics Ave, Mumbai, India',
      paymentMethod: 'UPI'
    },
    { 
      id: 'ORD-003', 
      customer: 'Bob Johnson', 
      customerEmail: 'bob@example.com',
      amount: 89.99, 
      status: 'delivered', 
      date: '2025-09-17',
      items: [
        { name: 'Soldering Station', qty: 1, price: 89.99 }
      ],
      shippingAddress: '789 Maker Lane, Bangalore, India',
      paymentMethod: 'Net Banking'
    }
  ];

  const [orders, setOrders] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewMode, setIsViewMode] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');

  const [formData, setFormData] = useState({
    customer: '',
    customerEmail: '',
    amount: '',
    status: 'pending',
    shippingAddress: '',
    paymentMethod: 'Credit Card',
    items: []
  });

  // Load orders from localStorage or use default orders
  useEffect(() => {
    const savedOrders = localStorage.getItem('sdq_orders');
    if (savedOrders) {
      try {
        const parsedOrders = JSON.parse(savedOrders);
        if (parsedOrders.length > 0) {
          setOrders(parsedOrders);
        } else {
          setOrders(defaultOrders);
          localStorage.setItem('sdq_orders', JSON.stringify(defaultOrders));
        }
      } catch (error) {
        console.error('Error parsing saved orders:', error);
        setOrders(defaultOrders);
        localStorage.setItem('sdq_orders', JSON.stringify(defaultOrders));
      }
    } else {
      setOrders(defaultOrders);
      localStorage.setItem('sdq_orders', JSON.stringify(defaultOrders));
    }
  }, []);

  // Save orders to localStorage whenever orders state changes
  useEffect(() => {
    if (orders.length > 0) {
      localStorage.setItem('sdq_orders', JSON.stringify(orders));
    }
  }, [orders]);

  // Filter orders based on search, status, and date
  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.customerEmail.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || order.status === filterStatus;
    
    let matchesDate = true;
    if (dateFilter !== 'all') {
      const orderDate = new Date(order.date);
      const today = new Date();
      
      switch (dateFilter) {
        case 'today':
          matchesDate = orderDate.toDateString() === today.toDateString();
          break;
        case 'week':
          const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
          matchesDate = orderDate >= weekAgo;
          break;
        case 'month':
          const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
          matchesDate = orderDate >= monthAgo;
          break;
        default:
          matchesDate = true;
      }
    }
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  // Handle view order details
  const handleViewOrder = (order) => {
    setEditingOrder(order);
    setIsViewMode(true);
    setFormData({
      customer: order.customer,
      customerEmail: order.customerEmail,
      amount: order.amount.toString(),
      status: order.status,
      shippingAddress: order.shippingAddress || '',
      paymentMethod: order.paymentMethod || 'Credit Card',
      items: order.items || []
    });
    setIsModalOpen(true);
  };

  // Handle edit order
  const handleEditOrder = (order) => {
    setEditingOrder(order);
    setIsViewMode(false);
    setFormData({
      customer: order.customer,
      customerEmail: order.customerEmail,
      amount: order.amount.toString(),
      status: order.status,
      shippingAddress: order.shippingAddress || '',
      paymentMethod: order.paymentMethod || 'Credit Card',
      items: order.items || []
    });
    setIsModalOpen(true);
  };

  // Handle add new order
  const handleAddOrder = () => {
    setEditingOrder(null);
    setIsViewMode(false);
    setFormData({
      customer: '',
      customerEmail: '',
      amount: '',
      status: 'pending',
      shippingAddress: '',
      paymentMethod: 'Credit Card',
      items: []
    });
    setIsModalOpen(true);
  };

  // Handle cancel/delete order
  const handleCancelOrder = (orderId, customer) => {
    const order = orders.find(o => o.id === orderId);
    
    if (order.status === 'delivered') {
      alert('Cannot cancel a delivered order!');
      return;
    }

    const action = order.status === 'cancelled' ? 'delete permanently' : 'cancel';
    
    if (window.confirm(`Are you sure you want to ${action} order ${orderId} from ${customer}?`)) {
      if (order.status === 'cancelled') {
        // Permanently delete cancelled orders
        const updatedOrders = orders.filter(o => o.id !== orderId);
        setOrders(updatedOrders);
        localStorage.setItem('sdq_orders', JSON.stringify(updatedOrders));
        alert(`Order ${orderId} has been permanently deleted.`);
      } else {
        // Mark as cancelled
        const updatedOrders = orders.map(o =>
          o.id === orderId ? { ...o, status: 'cancelled' } : o
        );
        setOrders(updatedOrders);
        localStorage.setItem('sdq_orders', JSON.stringify(updatedOrders));
        alert(`Order ${orderId} has been cancelled.`);
      }
    }
  };

  // Handle quick status change
  const handleStatusChange = (orderId, newStatus) => {
    const updatedOrders = orders.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    );
    setOrders(updatedOrders);
    localStorage.setItem('sdq_orders', JSON.stringify(updatedOrders));
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isViewMode) {
      setIsModalOpen(false);
      return;
    }
    
    // Validate form
    if (!formData.customer.trim() || !formData.customerEmail.trim() || !formData.amount) {
      alert('Please fill in all required fields');
      return;
    }

    let updatedOrders;

    if (editingOrder) {
      // Update existing order
      updatedOrders = orders.map(order =>
        order.id === editingOrder.id
          ? {
              ...order,
              ...formData,
              amount: parseFloat(formData.amount),
              items: formData.items
            }
          : order
      );
      setOrders(updatedOrders);
      alert(`Order ${editingOrder.id} has been successfully updated.`);
    } else {
      // Add new order
      const newOrderId = `ORD-${String(orders.length + 1).padStart(3, '0')}`;
      const newOrder = {
        id: newOrderId,
        date: new Date().toISOString().split('T')[0],
        ...formData,
        amount: parseFloat(formData.amount),
        items: formData.items.length > 0 ? formData.items : [
          { name: 'Custom Order', qty: 1, price: parseFloat(formData.amount) }
        ]
      };
      updatedOrders = [...orders, newOrder];
      setOrders(updatedOrders);
      alert(`Order ${newOrderId} has been successfully created.`);
    }

    localStorage.setItem('sdq_orders', JSON.stringify(updatedOrders));
    setIsModalOpen(false);
    setEditingOrder(null);
  };

  // Close modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingOrder(null);
    setIsViewMode(false);
  };

  // Reset to default orders
  const handleResetOrders = () => {
    if (window.confirm('Are you sure you want to reset all orders to default? This will remove all custom orders.')) {
      setOrders(defaultOrders);
      localStorage.setItem('sdq_orders', JSON.stringify(defaultOrders));
      alert('Orders have been reset to default.');
    }
  };

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="orders-manager">
      <div className="manager-header">
        <h2>Orders Management</h2>
        <div className="header-actions">
          <button className="reset-btn" onClick={handleResetOrders} title="Reset to default orders">
            🔄 Reset
          </button>
          <button className="add-btn" onClick={handleAddOrder}>
            + Add Order
          </button>
        </div>
      </div>

      {/* Debug Info */}
      <div style={{ 
        padding: '1rem', 
        background: '#f8f9fa', 
        border: '1px solid #dee2e6', 
        borderRadius: '4px',
        margin: '1rem 2rem',
        fontSize: '0.8rem',
        color: '#6c757d'
      }}>
        <strong>Debug Info:</strong> Total orders: {orders.length} | 
        Filtered orders: {filteredOrders.length} | 
        Pending: {orders.filter(o => o.status === 'pending').length} | 
        Shipped: {orders.filter(o => o.status === 'shipped').length} | 
        Delivered: {orders.filter(o => o.status === 'delivered').length}
      </div>

      {/* Filters and Search */}
      <div className="orders-filters">
        <input
          type="text"
          placeholder="Search orders, customers..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="filter-select"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <select
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          className="filter-select"
        >
          <option value="all">All Time</option>
          <option value="today">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
        </select>
      </div>

      <div className="orders-table">
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
              <th>Quick Actions</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map(order => (
                <tr key={order.id}>
                  <td>
                    <strong className="order-id-cell">{order.id}</strong>
                  </td>
                  <td>
                    <div className="customer-info">
                      <strong>{order.customer}</strong>
                      <small>{order.customerEmail}</small>
                    </div>
                  </td>
                  <td>
                    <strong className="amount-cell">{formatCurrency(order.amount)}</strong>
                  </td>
                  <td>
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      className={`status-select ${order.status}`}
                      disabled={order.status === 'delivered' || order.status === 'cancelled'}
                    >
                      <option value="pending">Pending</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td>{formatDate(order.date)}</td>
                  <td>
                    <div className="quick-actions">
                      {order.status === 'pending' && (
                        <button 
                          className="quick-btn ship-btn"
                          onClick={() => handleStatusChange(order.id, 'shipped')}
                          title="Mark as Shipped"
                        >
                          🚚
                        </button>
                      )}
                      {order.status === 'shipped' && (
                        <button 
                          className="quick-btn deliver-btn"
                          onClick={() => handleStatusChange(order.id, 'delivered')}
                          title="Mark as Delivered"
                        >
                          ✅
                        </button>
                      )}
                    </div>
                  </td>
                  <td className="actions">
                    <button 
                      className="view-btn"
                      onClick={() => handleViewOrder(order)}
                    >
                      👁️ View
                    </button>
                    <button 
                      className="edit-btn"
                      onClick={() => handleEditOrder(order)}
                      disabled={order.status === 'delivered'}
                    >
                      ✏️ Edit
                    </button>
                    <button 
                      className={order.status === 'cancelled' ? 'delete-btn' : 'cancel-btn'}
                      onClick={() => handleCancelOrder(order.id, order.customer)}
                      disabled={order.status === 'delivered'}
                    >
                      {order.status === 'cancelled' ? '🗑️ Delete' : '❌ Cancel'}
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="no-orders">
                  No orders found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal for Add/Edit/View Order */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal large-modal">
            <div className="modal-header">
              <h3>
                {isViewMode ? 'Order Details' : editingOrder ? 'Edit Order' : 'Add New Order'}
                {editingOrder && <span className="order-id-badge">{editingOrder.id}</span>}
              </h3>
              <button className="close-btn" onClick={handleCloseModal}>
                ×
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="order-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="customer">Customer Name *</label>
                  <input
                    type="text"
                    id="customer"
                    name="customer"
                    value={formData.customer}
                    onChange={handleInputChange}
                    placeholder="Enter customer name"
                    required
                    disabled={isViewMode}
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="customerEmail">Customer Email *</label>
                  <input
                    type="email"
                    id="customerEmail"
                    name="customerEmail"
                    value={formData.customerEmail}
                    onChange={handleInputChange}
                    placeholder="Enter customer email"
                    required
                    disabled={isViewMode}
                  />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="amount">Order Amount (₹) *</label>
                  <input
                    type="number"
                    step="0.01"
                    id="amount"
                    name="amount"
                    value={formData.amount}
                    onChange={handleInputChange}
                    placeholder="Enter order amount"
                    required
                    disabled={isViewMode}
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="status">Order Status</label>
                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    disabled={isViewMode}
                  >
                    <option value="pending">Pending</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="shippingAddress">Shipping Address</label>
                <textarea
                  id="shippingAddress"
                  name="shippingAddress"
                  value={formData.shippingAddress}
                  onChange={handleInputChange}
                  placeholder="Enter shipping address"
                  rows="3"
                  disabled={isViewMode}
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="paymentMethod">Payment Method</label>
                <select
                  id="paymentMethod"
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleInputChange}
                  disabled={isViewMode}
                >
                  <option value="Credit Card">Credit Card</option>
                  <option value="Debit Card">Debit Card</option>
                  <option value="UPI">UPI</option>
                  <option value="Net Banking">Net Banking</option>
                  <option value="Cash on Delivery">Cash on Delivery</option>
                </select>
              </div>

              {/* Order Items */}
              {formData.items.length > 0 && (
                <div className="form-group">
                  <label>Order Items</label>
                  <div className="items-list">
                    {formData.items.map((item, index) => (
                      <div key={index} className="item-row">
                        <span className="item-name">{item.name}</span>
                        <span className="item-qty">Qty: {item.qty}</span>
                        <span className="item-price">{formatCurrency(item.price)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="form-actions">
                <button type="button" onClick={handleCloseModal}>
                  {isViewMode ? 'Close' : 'Cancel'}
                </button>
                {!isViewMode && (
                  <button type="submit" className="submit-btn">
                    {editingOrder ? 'Update Order' : 'Create Order'}
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrdersManager;

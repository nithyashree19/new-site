import React, { createContext, useContext, useState, useEffect } from 'react';

const StoreContext = createContext();

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return context;
};

export const StoreProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([
    { id: 1, name: 'Admin User', email: 'admin@sdqelectronics.com', role: 'admin', status: 'active', joinDate: '2024-01-01' },
    { id: 2, name: 'John Doe', email: 'john@example.com', role: 'user', status: 'active', joinDate: '2024-12-01' },
    { id: 3, name: 'Jane Smith', email: 'jane@example.com', role: 'user', status: 'inactive', joinDate: '2024-11-15' }
  ]);

  // Load data from localStorage
  useEffect(() => {
    const savedOrders = localStorage.getItem('sdq_orders');
    const savedUsers = localStorage.getItem('sdq_users');
    
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch (error) {
        console.error('Error loading orders:', error);
      }
    }
    
    if (savedUsers) {
      try {
        setUsers(JSON.parse(savedUsers));
      } catch (error) {
        console.error('Error loading users:', error);
      }
    }
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('sdq_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('sdq_users', JSON.stringify(users));
  }, [users]);

  // Add new order
  const addOrder = (orderData) => {
    const newOrder = {
      id: `ORD-${String(orders.length + 1).padStart(3, '0')}`,
      date: new Date().toISOString(),
      ...orderData
    };
    setOrders(prev => [newOrder, ...prev]);
    return newOrder;
  };

  // Update order status
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  // Add new user
  const addUser = (userData) => {
    const newUser = {
      id: Math.max(...users.map(u => u.id)) + 1,
      joinDate: new Date().toISOString().split('T')[0],
      status: 'active',
      ...userData
    };
    setUsers(prev => [...prev, newUser]);
    return newUser;
  };

  // Update user
  const updateUser = (userId, userData) => {
    setUsers(prev => prev.map(user =>
      user.id === userId ? { ...user, ...userData } : user
    ));
  };

  // Delete user
  const deleteUser = (userId) => {
    setUsers(prev => prev.filter(user => user.id !== userId));
  };

  const value = {
    orders,
    users,
    addOrder,
    updateOrderStatus,
    addUser,
    updateUser,
    deleteUser
  };

  return (
    <StoreContext.Provider value={value}>
      {children}
    </StoreContext.Provider>
  );
};

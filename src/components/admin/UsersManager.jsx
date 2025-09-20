import React, { useState, useEffect } from 'react';

const UsersManager = () => {
  // Initial default users
  const defaultUsers = [
    { id: 1, name: 'Admin User', email: 'admin@sdqelectronics.com', role: 'admin', status: 'active', joinDate: '2024-01-01' },
    { id: 2, name: 'John Doe', email: 'john@example.com', role: 'user', status: 'active', joinDate: '2024-12-01' },
    { id: 3, name: 'Jane Smith', email: 'jane@example.com', role: 'user', status: 'inactive', joinDate: '2024-11-15' }
  ];

  const [users, setUsers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'user',
    status: 'active'
  });

  // Load users from localStorage or use default users
  useEffect(() => {
    const savedUsers = localStorage.getItem('sdq_users');
    if (savedUsers) {
      try {
        const parsedUsers = JSON.parse(savedUsers);
        if (parsedUsers.length > 0) {
          setUsers(parsedUsers);
        } else {
          // If empty array, use default users
          setUsers(defaultUsers);
          localStorage.setItem('sdq_users', JSON.stringify(defaultUsers));
        }
      } catch (error) {
        console.error('Error parsing saved users:', error);
        setUsers(defaultUsers);
        localStorage.setItem('sdq_users', JSON.stringify(defaultUsers));
      }
    } else {
      // No saved users, use default users
      setUsers(defaultUsers);
      localStorage.setItem('sdq_users', JSON.stringify(defaultUsers));
    }
  }, []);

  // Save users to localStorage whenever users state changes
  useEffect(() => {
    if (users.length > 0) {
      localStorage.setItem('sdq_users', JSON.stringify(users));
      console.log('Users saved to localStorage:', users); // Debug log
    }
  }, [users]);

  // Filter users based on search and filters
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  // Handle add new user
  const handleAddUser = () => {
    setEditingUser(null);
    setFormData({
      name: '',
      email: '',
      role: 'user',
      status: 'active'
    });
    setIsModalOpen(true);
  };

  // Handle edit user
  const handleEditUser = (user) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status
    });
    setIsModalOpen(true);
  };

  // Handle delete user with confirmation and persistence
  const handleDeleteUser = (userId, userName) => {
    // Prevent deleting the current admin user
    if (userId === 1) {
      alert('Cannot delete the main admin user!');
      return;
    }

    if (window.confirm(`Are you sure you want to delete user "${userName}"? This action cannot be undone.`)) {
      const updatedUsers = users.filter(user => user.id !== userId);
      setUsers(updatedUsers);
      
      // Immediately save to localStorage
      localStorage.setItem('sdq_users', JSON.stringify(updatedUsers));
      
      // Show success message
      setTimeout(() => {
        alert(`User "${userName}" has been successfully deleted and changes have been saved.`);
      }, 100);
    }
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission with persistence
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.name.trim() || !formData.email.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    // Check for duplicate email (except when editing the same user)
    const emailExists = users.some(user => 
      user.email === formData.email && 
      (!editingUser || user.id !== editingUser.id)
    );

    if (emailExists) {
      alert('A user with this email already exists');
      return;
    }

    let updatedUsers;

    if (editingUser) {
      // Update existing user
      updatedUsers = users.map(user =>
        user.id === editingUser.id
          ? { ...user, ...formData }
          : user
      );
      setUsers(updatedUsers);
      alert(`User "${formData.name}" has been successfully updated and saved.`);
    } else {
      // Add new user
      const newUser = {
        id: Math.max(...users.map(u => u.id)) + 1,
        joinDate: new Date().toISOString().split('T')[0],
        ...formData
      };
      updatedUsers = [...users, newUser];
      setUsers(updatedUsers);
      alert(`User "${formData.name}" has been successfully created and saved.`);
    }

    // Immediately save to localStorage
    localStorage.setItem('sdq_users', JSON.stringify(updatedUsers));

    setIsModalOpen(false);
    setEditingUser(null);
  };

  // Handle status toggle with persistence
  const handleToggleStatus = (userId, currentStatus) => {
    // Prevent deactivating the main admin
    if (userId === 1 && currentStatus === 'active') {
      alert('Cannot deactivate the main admin user!');
      return;
    }

    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
    const updatedUsers = users.map(user =>
      user.id === userId
        ? { ...user, status: newStatus }
        : user
    );
    
    setUsers(updatedUsers);
    
    // Immediately save to localStorage
    localStorage.setItem('sdq_users', JSON.stringify(updatedUsers));
  };

  // Close modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingUser(null);
  };

  // Reset to default users (for testing)
  const handleResetUsers = () => {
    if (window.confirm('Are you sure you want to reset all users to default? This will remove all custom users.')) {
      setUsers(defaultUsers);
      localStorage.setItem('sdq_users', JSON.stringify(defaultUsers));
      alert('Users have been reset to default.');
    }
  };

  return (
    <div className="users-manager">
      <div className="manager-header">
        <h2>Users Management</h2>
        <div className="header-actions">
          <button className="reset-btn" onClick={handleResetUsers} title="Reset to default users">
            🔄 Reset
          </button>
          <button className="add-btn" onClick={handleAddUser}>
            + Add User
          </button>
        </div>
      </div>

      {/* Debug Info (you can remove this in production) */}
      <div style={{ 
        padding: '1rem', 
        background: '#f8f9fa', 
        border: '1px solid #dee2e6', 
        borderRadius: '4px',
        margin: '1rem 2rem',
        fontSize: '0.8rem',
        color: '#6c757d'
      }}>
        <strong>Debug Info:</strong> Total users: {users.length} | 
        Filtered users: {filteredUsers.length} | 
        Data source: {localStorage.getItem('sdq_users') ? 'localStorage' : 'default'}
      </div>

      {/* Filters and Search */}
      <div className="users-filters">
        <input
          type="text"
          placeholder="Search users..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        <select
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
          className="filter-select"
        >
          <option value="all">All Roles</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
        </select>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="filter-select"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      <div className="users-table">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Join Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map(user => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>
                    <div className="user-info">
                      <strong>{user.name}</strong>
                      {user.id === 1 && <span className="admin-badge">Main Admin</span>}
                    </div>
                  </td>
                  <td>{user.email}</td>
                  <td>
                    <span className={`role-badge ${user.role}`}>
                      {user.role.toUpperCase()}
                    </span>
                  </td>
                  <td>
                    <button
                      className={`status-badge ${user.status} clickable`}
                      onClick={() => handleToggleStatus(user.id, user.status)}
                      title="Click to toggle status"
                    >
                      {user.status.toUpperCase()}
                    </button>
                  </td>
                  <td>{user.joinDate || 'N/A'}</td>
                  <td className="actions">
                    <button 
                      className="edit-btn"
                      onClick={() => handleEditUser(user)}
                    >
                      Edit
                    </button>
                    <button 
                      className="delete-btn"
                      onClick={() => handleDeleteUser(user.id, user.name)}
                      disabled={user.id === 1}
                      title={user.id === 1 ? "Cannot delete main admin" : "Delete user"}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="no-users">
                  No users found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal for Add/Edit User */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>{editingUser ? 'Edit User' : 'Add New User'}</h3>
              <button className="close-btn" onClick={handleCloseModal}>
                ×
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="user-form">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter full name"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter email address"
                  required
                />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="role">Role</label>
                  <select
                    id="role"
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="status">Status</label>
                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
              
              <div className="form-actions">
                <button type="button" onClick={handleCloseModal}>
                  Cancel
                </button>
                <button type="submit" className="submit-btn">
                  {editingUser ? 'Update User' : 'Create User'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersManager;

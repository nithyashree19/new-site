import React, { useState } from 'react';

const Settings = () => {
  const [settings, setSettings] = useState({
    storeName: 'SDQ Electronics',
    storeEmail: 'info@sdqelectronics.com',
    storePhone: '+91-9876543210',
    storeAddress: '123 Electronics Street, Tech City, India',
    currency: 'INR',
    taxRate: 18,
    shippingFee: 50,
    freeShippingThreshold: 1000,
    emailNotifications: true,
    smsNotifications: false,
    inventoryAlerts: true,
    lowStockThreshold: 10
  });

  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (field, value) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSaving(false);
    alert('Settings saved successfully!');
  };

  return (
    <div className="settings-manager">
      <div className="manager-header">
        <h2>Store Settings</h2>
        <button 
          className="save-btn" 
          onClick={handleSave}
          disabled={isSaving}
        >
          {isSaving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      <div className="settings-content">
        <div className="settings-section">
          <h3>Store Information</h3>
          <div className="settings-grid">
            <div className="form-group">
              <label>Store Name</label>
              <input
                type="text"
                value={settings.storeName}
                onChange={(e) => handleChange('storeName', e.target.value)}
              />
            </div>
            
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                value={settings.storeEmail}
                onChange={(e) => handleChange('storeEmail', e.target.value)}
              />
            </div>
            
            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                value={settings.storePhone}
                onChange={(e) => handleChange('storePhone', e.target.value)}
              />
            </div>
            
            <div className="form-group full-width">
              <label>Store Address</label>
              <textarea
                value={settings.storeAddress}
                onChange={(e) => handleChange('storeAddress', e.target.value)}
                rows="3"
              />
            </div>
          </div>
        </div>

        <div className="settings-section">
          <h3>Business Settings</h3>
          <div className="settings-grid">
            <div className="form-group">
              <label>Currency</label>
              <select
                value={settings.currency}
                onChange={(e) => handleChange('currency', e.target.value)}
              >
                <option value="INR">Indian Rupee (₹)</option>
                <option value="USD">US Dollar ($)</option>
                <option value="EUR">Euro (€)</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Tax Rate (%)</label>
              <input
                type="number"
                value={settings.taxRate}
                onChange={(e) => handleChange('taxRate', Number(e.target.value))}
                min="0"
                max="50"
              />
            </div>
            
            <div className="form-group">
              <label>Shipping Fee (₹)</label>
              <input
                type="number"
                value={settings.shippingFee}
                onChange={(e) => handleChange('shippingFee', Number(e.target.value))}
                min="0"
              />
            </div>
            
            <div className="form-group">
              <label>Free Shipping Threshold (₹)</label>
              <input
                type="number"
                value={settings.freeShippingThreshold}
                onChange={(e) => handleChange('freeShippingThreshold', Number(e.target.value))}
                min="0"
              />
            </div>
          </div>
        </div>

        <div className="settings-section">
          <h3>Notifications</h3>
          <div className="toggle-settings">
            <div className="toggle-item">
              <div>
                <strong>Email Notifications</strong>
                <p>Receive notifications via email</p>
              </div>
              <label className="toggle">
                <input
                  type="checkbox"
                  checked={settings.emailNotifications}
                  onChange={(e) => handleChange('emailNotifications', e.target.checked)}
                />
                <span className="slider"></span>
              </label>
            </div>
            
            <div className="toggle-item">
              <div>
                <strong>SMS Notifications</strong>
                <p>Receive notifications via SMS</p>
              </div>
              <label className="toggle">
                <input
                  type="checkbox"
                  checked={settings.smsNotifications}
                  onChange={(e) => handleChange('smsNotifications', e.target.checked)}
                />
                <span className="slider"></span>
              </label>
            </div>
            
            <div className="toggle-item">
              <div>
                <strong>Inventory Alerts</strong>
                <p>Get notified when products are low on stock</p>
              </div>
              <label className="toggle">
                <input
                  type="checkbox"
                  checked={settings.inventoryAlerts}
                  onChange={(e) => handleChange('inventoryAlerts', e.target.checked)}
                />
                <span className="slider"></span>
              </label>
            </div>
          </div>
          
          <div className="form-group">
            <label>Low Stock Threshold</label>
            <input
              type="number"
              value={settings.lowStockThreshold}
              onChange={(e) => handleChange('lowStockThreshold', Number(e.target.value))}
              min="1"
              max="100"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;

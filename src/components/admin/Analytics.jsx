import React, { useState, useEffect } from 'react';

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('7days');
  const [analytics, setAnalytics] = useState({
    totalSales: 0,
    totalOrders: 0,
    averageOrderValue: 0,
    conversionRate: 0,
    topProducts: [],
    salesData: []
  });

  useEffect(() => {
    // Simulate loading analytics data
    const mockData = {
      totalSales: 45678.90,
      totalOrders: 156,
      averageOrderValue: 292.81,
      conversionRate: 3.2,
      topProducts: [
        { name: 'Arduino Nano', sales: 45, revenue: 810 },
        { name: 'Raspberry Pi 5', sales: 23, revenue: 2507 },
        { name: 'Digital Multimeter', sales: 18, revenue: 2699.82 },
        { name: 'Breadboard Kit', sales: 67, revenue: 1658.25 },
        { name: 'ESP32 DevKit', sales: 89, revenue: 1334.11 }
      ],
      salesData: [
        { date: '2025-09-13', sales: 2500 },
        { date: '2025-09-14', sales: 3200 },
        { date: '2025-09-15', sales: 2800 },
        { date: '2025-09-16', sales: 4100 },
        { date: '2025-09-17', sales: 3600 },
        { date: '2025-09-18', sales: 4500 },
        { date: '2025-09-19', sales: 5200 }
      ]
    };
    
    setAnalytics(mockData);
  }, [timeRange]);

  return (
    <div className="analytics-manager">
      <div className="manager-header">
        <h2>Analytics & Reports</h2>
        <select 
          value={timeRange} 
          onChange={(e) => setTimeRange(e.target.value)}
          className="time-range-select"
        >
          <option value="7days">Last 7 Days</option>
          <option value="30days">Last 30 Days</option>
          <option value="90days">Last 3 Months</option>
          <option value="1year">Last Year</option>
        </select>
      </div>

      <div className="analytics-content">
        {/* Key Metrics */}
        <div className="metrics-grid">
          <div className="metric-card sales">
            <div className="metric-icon">💰</div>
            <div className="metric-content">
              <h3>₹{analytics.totalSales.toLocaleString()}</h3>
              <p>Total Sales</p>
              <span className="metric-change positive">+12.5%</span>
            </div>
          </div>
          
          <div className="metric-card orders">
            <div className="metric-icon">🛒</div>
            <div className="metric-content">
              <h3>{analytics.totalOrders}</h3>
              <p>Total Orders</p>
              <span className="metric-change positive">+8.3%</span>
            </div>
          </div>
          
          <div className="metric-card aov">
            <div className="metric-icon">📊</div>
            <div className="metric-content">
              <h3>₹{analytics.averageOrderValue.toFixed(2)}</h3>
              <p>Avg Order Value</p>
              <span className="metric-change positive">+5.1%</span>
            </div>
          </div>
          
          <div className="metric-card conversion">
            <div className="metric-icon">🎯</div>
            <div className="metric-content">
              <h3>{analytics.conversionRate}%</h3>
              <p>Conversion Rate</p>
              <span className="metric-change negative">-2.1%</span>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="analytics-section">
          <div className="chart-container">
            <h3>Sales Trend</h3>
            <div className="simple-chart">
              {analytics.salesData.map((item, index) => (
                <div key={index} className="chart-bar">
                  <div 
                    className="bar" 
                    style={{height: `${(item.sales / 6000) * 100}%`}}
                    title={`₹${item.sales} on ${item.date}`}
                  ></div>
                  <span className="bar-label">{item.date.split('-')[2]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Products */}
        <div className="analytics-section">
          <h3>Top Selling Products</h3>
          <div className="top-products">
            {analytics.topProducts.map((product, index) => (
              <div key={index} className="product-row">
                <div className="product-rank">#{index + 1}</div>
                <div className="product-info">
                  <strong>{product.name}</strong>
                  <small>{product.sales} units sold</small>
                </div>
                <div className="product-revenue">₹{product.revenue.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;

import React, { useState, useEffect } from 'react';
import { productAPI, orderAPI, reviewAPI, userAPI } from '../services/api';
import './AdminDashboard.css';

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(false);
  
  // Overview stats
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    totalReviews: 0,
    totalUsers: 0,
    lowStockProducts: 0,
    todayOrders: 0,
    pendingOrders: 0
  });

  // Sales Analytics
  const [salesData, setSalesData] = useState({
    daily: [],
    weekly: [],
    monthly: []
  });
  const [topProducts, setTopProducts] = useState([]);
  const [revenueByCategory, setRevenueByCategory] = useState([]);
  const [salesPeriod, setSalesPeriod] = useState(7); // 7, 15, or 30 days

  // Products & Inventory
  const [products, setProducts] = useState([]);
  const [lowStockItems, setLowStockItems] = useState([]);
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    category: '',
    size: '',
    color: '',
    image_url: ''
  });

  // Orders
  const [orders, setOrders] = useState([]);
  const [orderStats, setOrderStats] = useState({
    pending: 0,
    processing: 0,
    shipped: 0,
    delivered: 0,
    cancelled: 0
  });

  // Customers
  const [customers, setCustomers] = useState([]);
  const [customerStats, setCustomerStats] = useState({
    totalCustomers: 0,
    newThisMonth: 0,
    activeCustomers: 0
  });

  // Reviews
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetchOverviewStats();
    fetchSalesAnalytics(salesPeriod);
  }, []);

  useEffect(() => {
    if (activeTab === 'products') {
      fetchProducts();
      fetchLowStockItems();
    } else if (activeTab === 'orders') {
      fetchOrders();
    } else if (activeTab === 'customers') {
      fetchCustomers();
    } else if (activeTab === 'reviews') {
      fetchReviews();
    } else if (activeTab === 'analytics') {
      fetchSalesAnalytics(salesPeriod);
    }
  }, [activeTab]);

  const fetchOverviewStats = async () => {
    try {
      console.log('📊 Fetching overview stats...');
      
      const [productsRes, ordersRes, reviewsRes] = await Promise.all([
        productAPI.getProducts({ limit: 1 }),
        orderAPI.getAllOrders({ limit: 1000 }),
        reviewAPI.getAllReviews({ limit: 1 })
      ]);

      console.log('📦 Products Response:', productsRes.data);
      console.log('🛒 Orders Response:', ordersRes.data);
      console.log('⭐ Reviews Response:', reviewsRes.data);

      const allOrders = ordersRes.data.orders || [];
      const today = new Date().toDateString();
      const todayOrders = allOrders.filter(order => 
        new Date(order.created_at).toDateString() === today
      );

      // Count orders by status
      const orderStatusCount = allOrders.reduce((acc, order) => {
        acc[order.status] = (acc[order.status] || 0) + 1;
        return acc;
      }, {});

      const calculatedStats = {
        totalProducts: productsRes.data.pagination?.totalItems || 0,
        totalOrders: ordersRes.data.pagination?.totalItems || allOrders.length,
        totalRevenue: allOrders.reduce((sum, order) => sum + parseFloat(order.total || 0), 0),
        totalReviews: reviewsRes.data.pagination?.totalItems || 0,
        todayOrders: todayOrders.length,
        pendingOrders: orderStatusCount.pending || 0,
        lowStockProducts: 0 // Will be calculated when fetching products
      };

      console.log('✅ Calculated Stats:', calculatedStats);
      setStats(calculatedStats);

      setOrderStats({
        pending: orderStatusCount.pending || 0,
        processing: orderStatusCount.processing || 0,
        shipped: orderStatusCount.shipped || 0,
        delivered: orderStatusCount.delivered || 0,
        cancelled: orderStatusCount.cancelled || 0
      });
    } catch (error) {
      console.error('❌ Error fetching overview stats:', error);
      console.error('Error details:', error.response?.data || error.message);
      alert('Failed to load dashboard data. Please check if you are logged in as admin.');
    }
  };

  const fetchSalesAnalytics = async (days = salesPeriod) => {
    try {
      console.log('📈 Fetching sales analytics...');
      const response = await orderAPI.getAllOrders({ limit: 1000 });
      const orders = response.data.orders || [];
      
      console.log('📊 Analytics Orders:', orders.length, 'orders found');

      // Calculate daily sales (last N days based on selection)
      const lastNDays = Array.from({ length: days }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - i);
        return date.toISOString().split('T')[0];
      }).reverse();

      const dailySales = lastNDays.map(date => {
        const dayOrders = orders.filter(order => 
          order.created_at && order.created_at.startsWith(date)
        );
        return {
          date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          revenue: dayOrders.reduce((sum, order) => sum + parseFloat(order.total || 0), 0),
          orders: dayOrders.length
        };
      });

      setSalesData({ ...salesData, daily: dailySales });

      // Calculate top products
      const productSales = {};
      orders.forEach(order => {
        order.order_items?.forEach(item => {
          const productName = item.variant?.product?.name || 'Unknown Product';
          if (!productSales[productName]) {
            productSales[productName] = {
              name: productName,
              quantity: 0,
              revenue: 0
            };
          }
          productSales[productName].quantity += item.quantity;
          productSales[productName].revenue += parseFloat(item.price) * item.quantity;
        });
      });

      const sortedProducts = Object.values(productSales)
        .sort((a, b) => b.revenue - a.revenue)
        .slice(0, 5);
      setTopProducts(sortedProducts);

      // Calculate revenue by category
      const categoryRevenue = {};
      orders.forEach(order => {
        order.order_items?.forEach(item => {
          const category = item.variant?.product?.category || 'Uncategorized';
          categoryRevenue[category] = (categoryRevenue[category] || 0) + 
            parseFloat(item.price) * item.quantity;
        });
      });

      const categoryData = Object.entries(categoryRevenue).map(([category, revenue]) => ({
        category,
        revenue
      })).sort((a, b) => b.revenue - a.revenue);

      setRevenueByCategory(categoryData);
    } catch (error) {
      console.error('Error fetching sales analytics:', error);
    }
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await productAPI.getProducts({ limit: 1000 });
      const allProducts = response.data.products;
      setProducts(allProducts);

      // Calculate low stock items (stock < 10)
      const lowStock = allProducts.filter(p => {
        const totalStock = p.variants?.reduce((sum, v) => sum + (v.stock || 0), 0) || 0;
        return totalStock > 0 && totalStock < 10;
      });
      setLowStockItems(lowStock);
      setStats(prev => ({ ...prev, lowStockProducts: lowStock.length }));
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchLowStockItems = async () => {
    // Already calculated in fetchProducts
  };

  const fetchOrders = async () => {
    setLoading(true);
    try {
      console.log('🛒 Fetching orders for table...');
      const response = await orderAPI.getAllOrders({ limit: 100 });
      console.log('🛒 Orders for table:', response.data);
      setOrders(response.data.orders || []);
    } catch (error) {
      console.error('❌ Error fetching orders:', error);
      console.error('Error details:', error.response?.data || error.message);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchCustomers = async () => {
    setLoading(true);
    try {
      console.log('👥 Fetching customers...');
      const response = await userAPI.getAllUsers({ limit: 1000 });
      
      console.log('👥 Users Response:', response.data);
      const users = response.data.users || [];
      const customerUsers = users.filter(u => u.role !== 'admin');
      
      console.log('✅ Found', customerUsers.length, 'customers');
      
      setCustomers(customerUsers);
      setCustomerStats({
        totalCustomers: customerUsers.length,
        newThisMonth: customerUsers.filter(u => {
          const createdDate = new Date(u.created_at);
          const now = new Date();
          return createdDate.getMonth() === now.getMonth() && 
                 createdDate.getFullYear() === now.getFullYear();
        }).length,
        activeCustomers: customerUsers.length // Can be refined with order history
      });
    } catch (error) {
      console.error('❌ Error fetching customers:', error);
      console.error('Error details:', error.response?.data || error.message);
      setCustomers([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const response = await reviewAPI.getAllReviews({ limit: 100 });
      setReviews(response.data.reviews);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await productAPI.createProduct(productForm);
      setProductForm({
        name: '',
        description: '',
        price: '',
        stock: '',
        category: '',
        size: '',
        color: '',
        image_url: ''
      });
      fetchProducts();
      alert('Product created successfully!');
    } catch (error) {
      console.error('Error creating product:', error);
      alert('Failed to create product');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productAPI.deleteProduct(productId);
        fetchProducts();
        alert('Product deleted successfully!');
      } catch (error) {
        console.error('Error deleting product:', error);
        alert('Failed to delete product');
      }
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      try {
        await reviewAPI.deleteReviewAdmin(reviewId);
        fetchReviews();
        alert('Review deleted successfully!');
      } catch (error) {
        console.error('Error deleting review:', error);
        alert('Failed to delete review');
      }
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      await orderAPI.updateOrderStatus(orderId, status);
      // Update local state immediately for better UX
      setOrders(prevOrders => 
        prevOrders.map(order => 
          order.id === orderId ? { ...order, status } : order
        )
      );
      fetchOverviewStats();
      // Show success message
      const order = orders.find(o => o.id === orderId);
      console.log(`✅ Order #${orderId} status updated to ${status}`);
    } catch (error) {
      console.error('Error updating order status:', error);
      alert(`Failed to update order status: ${error.response?.data?.error || error.message}`);
      // Refresh orders to get correct status
      fetchOrders();
    }
  };

  return (
    <div className="admin-dashboard">
      <div className="dashboard-container">
        {/* Header */}
        <div className="dashboard-header">
          <h1 className="dashboard-title">📊 Store Manager Dashboard</h1>
          <p className="dashboard-subtitle">Complete control of your retail business</p>
        </div>

        {/* Navigation Tabs */}
        <div className="dashboard-tabs">
          <nav className="tabs-nav">
            {[
              { id: 'overview', name: '📈 Overview' },
              { id: 'analytics', name: '📊 Analytics' },
              { id: 'products', name: '📦 Products' },
              { id: 'orders', name: '🛒 Orders' },
              { id: 'customers', name: '👥 Customers' },
              { id: 'reviews', name: '⭐ Reviews' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
              >
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div>
            {/* Key Metrics */}
            <div className="metrics-grid">
              <div className="metric-card gradient-blue">
                <div className="metric-header">
                  <div className="metric-icon">
                    <svg style={{ width: '32px', height: '32px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                  <span className="metric-label">Total</span>
                </div>
                <p className="metric-value">{stats.totalProducts}</p>
                <p className="metric-description">Products in Store</p>
              </div>

              <div className="metric-card gradient-green">
                <div className="metric-header">
                  <div className="metric-icon">
                    <svg style={{ width: '32px', height: '32px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <span className="metric-label">All Time</span>
                </div>
                <p className="metric-value">{stats.totalOrders}</p>
                <p className="metric-description">Total Orders</p>
              </div>

              <div className="metric-card gradient-yellow">
                <div className="metric-header">
                  <div className="metric-icon">
                    <svg style={{ width: '32px', height: '32px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                    </svg>
                  </div>
                  <span className="metric-label">Revenue</span>
                </div>
                <p className="metric-value">${stats.totalRevenue.toFixed(2)}</p>
                <p className="metric-description">Total Revenue</p>
              </div>

              <div className="metric-card gradient-purple">
                <div className="metric-header">
                  <div className="metric-icon">
                    <svg style={{ width: '32px', height: '32px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <span className="metric-label">Customers</span>
                </div>
                <p className="metric-value">{customerStats.totalCustomers}</p>
                <p className="metric-description">Registered Users</p>
              </div>
            </div>

            {/* Secondary Metrics */}
            <div className="secondary-metrics">
              <div className="secondary-card">
                <div className="secondary-info">
                  <h3>Today's Orders</h3>
                  <p>{stats.todayOrders}</p>
                </div>
                <div className="secondary-icon blue">
                  <span>📅</span>
                </div>
              </div>

              <div className="secondary-card">
                <div className="secondary-info">
                  <h3>Pending Orders</h3>
                  <p className="orange">{stats.pendingOrders}</p>
                </div>
                <div className="secondary-icon orange">
                  <span>⏳</span>
                </div>
              </div>

              <div className="secondary-card">
                <div className="secondary-info">
                  <h3>Low Stock Items</h3>
                  <p className="red">{stats.lowStockProducts}</p>
                </div>
                <div className="secondary-icon red">
                  <span>⚠️</span>
                </div>
              </div>
            </div>

            {/* Order Status Distribution */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">📊 Order Status Distribution</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {Object.entries(orderStats).map(([status, count]) => (
                  <div key={status} className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-2xl font-bold text-gray-900">{count}</p>
                    <p className="text-sm text-gray-600 capitalize">{status}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Low Stock Alert */}
            {lowStockItems.length > 0 && (
              <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-6">
                <div className="flex items-start">
                  <span className="text-2xl mr-3">⚠️</span>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-red-900 mb-2">Low Stock Alert!</h3>
                    <p className="text-red-700 mb-3">{lowStockItems.length} products are running low on stock.</p>
                    <div className="space-y-2">
                      {lowStockItems.slice(0, 5).map(product => {
                        const totalStock = product.variants?.reduce((sum, v) => sum + (v.stock || 0), 0) || 0;
                        return (
                          <div key={product.id} className="flex justify-between items-center bg-white p-2 rounded">
                            <span className="text-sm font-medium text-gray-900">{product.name}</span>
                            <span className="text-sm text-red-600 font-semibold">{totalStock} left</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="analytics-container">
            {/* Sales Chart */}
            <div className="analytics-card sales-chart-card">
              <div className="analytics-card-header">
                <div>
                  <h3 className="analytics-title">📈 Sales Performance</h3>
                  <div className="period-selector">
                    <button
                      className={`period-btn ${salesPeriod === 7 ? 'active' : ''}`}
                      onClick={() => {
                        setSalesPeriod(7);
                        fetchSalesAnalytics(7);
                      }}
                    >
                      7 Days
                    </button>
                    <button
                      className={`period-btn ${salesPeriod === 15 ? 'active' : ''}`}
                      onClick={() => {
                        setSalesPeriod(15);
                        fetchSalesAnalytics(15);
                      }}
                    >
                      15 Days
                    </button>
                    <button
                      className={`period-btn ${salesPeriod === 30 ? 'active' : ''}`}
                      onClick={() => {
                        setSalesPeriod(30);
                        fetchSalesAnalytics(30);
                      }}
                    >
                      30 Days
                    </button>
                  </div>
                </div>
                <div className="analytics-icon sales-icon">📊</div>
              </div>
              <div className="analytics-content">
                {salesData.daily.length > 0 ? (
                  <div className="sales-chart-wrapper">
                    {/* Chart Container with Y-Axis */}
                    <div className="chart-container">
                      {/* Y-Axis Labels */}
                      <div className="chart-y-axis">
                        {(() => {
                          const maxRevenue = Math.max(...salesData.daily.map(d => d.revenue));
                          const yAxisSteps = 5;
                          const stepValue = maxRevenue / yAxisSteps;
                          return Array.from({ length: yAxisSteps + 1 }, (_, i) => {
                            const value = stepValue * (yAxisSteps - i);
                            return (
                              <div key={i} className="y-axis-label">
                                ${value.toFixed(0)}
                              </div>
                            );
                          });
                        })()}
                      </div>
                      
                      {/* Chart Area */}
                      <div className="chart-area">
                        {/* Grid Lines */}
                        <div className="chart-grid">
                          {Array.from({ length: 6 }, (_, i) => (
                            <div key={i} className="grid-line"></div>
                          ))}
                        </div>
                        
                        {/* Chart Bars */}
                        <div className="chart-bars-vertical">
                          {salesData.daily.map((day, index) => {
                            const maxRevenue = Math.max(...salesData.daily.map(d => d.revenue));
                            const percentage = maxRevenue > 0 ? (day.revenue / maxRevenue) * 100 : 0;
                            
                            return (
                              <div 
                                key={index} 
                                className="chart-bar-vertical-wrapper"
                                style={{ animationDelay: `${index * 0.05}s` }}
                              >
                                <div className="bar-tooltip">
                                  <div className="tooltip-content">
                                    <div className="tooltip-date">{day.date}</div>
                                    <div className="tooltip-revenue">${day.revenue.toFixed(2)}</div>
                                    <div className="tooltip-orders">{day.orders} orders</div>
                                  </div>
                                </div>
                                <div 
                                  className="chart-bar-vertical"
                                  style={{ height: `${percentage}%` }}
                                >
                                  <div className="bar-fill-gradient"></div>
                                </div>
                                <div className="bar-label">{day.date}</div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                    
                    {/* Summary Stats */}
                    <div className="chart-summary">
                      <div className="summary-item">
                        <span className="summary-label">Total Revenue</span>
                        <span className="summary-value">
                          ${salesData.daily.reduce((sum, day) => sum + day.revenue, 0).toFixed(2)}
                        </span>
                      </div>
                      <div className="summary-item">
                        <span className="summary-label">Total Orders</span>
                        <span className="summary-value">
                          {salesData.daily.reduce((sum, day) => sum + day.orders, 0)}
                        </span>
                      </div>
                      <div className="summary-item">
                        <span className="summary-label">Avg Daily</span>
                        <span className="summary-value">
                          ${(salesData.daily.reduce((sum, day) => sum + day.revenue, 0) / salesData.daily.length).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="no-data-message">No sales data available</div>
                )}
              </div>
            </div>

            {/* Top Products */}
            <div className="analytics-card top-products-card">
              <div className="analytics-card-header">
                <h3 className="analytics-title">🏆 Top Selling Products</h3>
                <div className="analytics-icon products-icon">⭐</div>
              </div>
              <div className="analytics-content">
                {topProducts.length > 0 ? (
                  <div className="top-products-list">
                    {topProducts.map((product, index) => (
                      <div key={index} className="top-product-item" style={{ animationDelay: `${index * 0.1}s` }}>
                        <div className={`product-rank-badge rank-${index + 1}`}>
                          #{index + 1}
                        </div>
                        <div className="product-info">
                          <p className="product-name">{product.name}</p>
                          <p className="product-details">{product.quantity} units sold</p>
                        </div>
                        <div className="product-revenue">
                          <p className="revenue-amount">${product.revenue.toFixed(2)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="no-data-message">No product sales data available</div>
                )}
              </div>
            </div>

            {/* Revenue by Category */}
            <div className="analytics-card category-revenue-card">
              <div className="analytics-card-header">
                <h3 className="analytics-title">📊 Revenue by Category</h3>
                <div className="analytics-icon category-icon">💼</div>
              </div>
              <div className="analytics-content">
                {revenueByCategory.length > 0 ? (
                  <div className="chart-bars">
                    {revenueByCategory.map((cat, index) => {
                      const maxRevenue = Math.max(...revenueByCategory.map(c => c.revenue));
                      const percentage = maxRevenue > 0 ? (cat.revenue / maxRevenue) * 100 : 0;
                      
                      return (
                        <div key={index} className="chart-bar-item" style={{ animationDelay: `${index * 0.1}s` }}>
                          <div className="chart-bar-header">
                            <span className="chart-bar-label capitalize">{cat.category}</span>
                            <span className="chart-bar-value">${cat.revenue.toFixed(2)}</span>
                          </div>
                          <div className="chart-bar-container">
                            <div 
                              className="chart-bar-fill purple"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="no-data-message">No category revenue data available</div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="products-tab-container">
            {/* Add Product Form */}
            <div className="analytics-card product-form-card">
              <div className="analytics-card-header">
                <h2 className="analytics-title">➕ Add New Product</h2>
                <div className="analytics-icon product-form-icon">📝</div>
              </div>
              <form onSubmit={handleProductSubmit} className="product-form">
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Product Name</label>
                    <input
                      type="text"
                      value={productForm.name}
                      onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                      className="form-input"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Price ($)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={productForm.price}
                      onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                      className="form-input"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Stock</label>
                    <input
                      type="number"
                      value={productForm.stock}
                      onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                      className="form-input"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Category</label>
                    <select
                      value={productForm.category}
                      onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                      className="form-input"
                      required
                    >
                      <option value="">Select Category</option>
                      <option value="men">Men</option>
                      <option value="women">Women</option>
                      <option value="kids">Kids</option>
                      <option value="shoes">Shoes</option>
                      <option value="accessories">Accessories</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Size</label>
                    <input
                      type="text"
                      value={productForm.size}
                      onChange={(e) => setProductForm({ ...productForm, size: e.target.value })}
                      className="form-input"
                      placeholder="e.g., S, M, L, XL or 8, 9, 10"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Color</label>
                    <input
                      type="text"
                      value={productForm.color}
                      onChange={(e) => setProductForm({ ...productForm, color: e.target.value })}
                      className="form-input"
                      placeholder="e.g., Black, White, Blue"
                    />
                  </div>
                  <div className="form-group full-width">
                    <label className="form-label">Description</label>
                    <textarea
                      value={productForm.description}
                      onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                      className="form-input form-textarea"
                      rows={3}
                      placeholder="Product description..."
                    />
                  </div>
                  <div className="form-group full-width">
                    <label className="form-label">Image URL</label>
                    <input
                      type="url"
                      value={productForm.image_url}
                      onChange={(e) => setProductForm({ ...productForm, image_url: e.target.value })}
                      className="form-input"
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>
                  <div className="form-group full-width">
                    <button
                      type="submit"
                      disabled={loading}
                      className="submit-product-btn"
                    >
                      {loading ? 'Adding Product...' : '✅ Add Product'}
                    </button>
                  </div>
                </div>
              </form>
            </div>

            {/* Products List */}
            <div className="analytics-card products-list-card">
              <div className="analytics-card-header">
                <h2 className="analytics-title">📦 All Products ({products.length})</h2>
                <div className="analytics-icon products-list-icon">📊</div>
              </div>
              <div className="products-table-wrapper">
                <div className="products-grid">
                  {products.slice(0, 50).map((product) => {
                    const totalStock = product.variants?.reduce((sum, v) => sum + (v.stock || 0), 0) || 0;
                    return (
                      <div key={product.id} className="product-card">
                        <div className="product-image-container">
                          <img
                            src={product.image_url || 'https://via.placeholder.com/200x200?text=No+Image'}
                            alt={product.name}
                            className="product-image"
                          />
                          <div className="product-overlay">
                            <button
                              onClick={() => handleDeleteProduct(product.id)}
                              className="delete-product-btn"
                            >
                              🗑️ Delete
                            </button>
                          </div>
                        </div>
                        <div className="product-card-content">
                          <h3 className="product-card-name">{product.name}</h3>
                          <div className="product-card-details">
                            <div className="product-detail-item">
                              <span className="detail-label">Price</span>
                              <span className="detail-value price-value">${product.price}</span>
                            </div>
                            <div className="product-detail-item">
                              <span className="detail-label">Stock</span>
                              <span className={`detail-value stock-value ${totalStock < 10 ? 'low-stock' : totalStock === 0 ? 'out-of-stock' : 'in-stock'}`}>
                                {totalStock}
                              </span>
                            </div>
                          </div>
                          <div className="product-card-footer">
                            <span className="category-badge capitalize">{product.category}</span>
                            {totalStock === 0 ? (
                              <span className="status-badge out-of-stock-badge">Out of Stock</span>
                            ) : totalStock < 10 ? (
                              <span className="status-badge low-stock-badge">Low Stock</span>
                            ) : (
                              <span className="status-badge in-stock-badge">In Stock</span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="orders-tab-container">
            <div className="analytics-card orders-list-card">
              <div className="analytics-card-header">
                <h2 className="analytics-title">🛒 Orders Management ({orders.length})</h2>
                <div className="analytics-icon orders-icon">📦</div>
              </div>
              <div className="orders-grid-wrapper">
                {orders.length > 0 ? (
                  <div className="orders-grid">
                    {orders.map((order) => (
                      <div key={order.id} className="order-card">
                        <div className="order-card-header">
                          <div className="order-id-section">
                            <span className="order-id-label">Order ID</span>
                            <span className="order-id-value">#{order.id}</span>
                          </div>
                          <div className={`order-status-badge status-${order.status}`}>
                            {order.status.toUpperCase()}
                          </div>
                        </div>
                        
                        <div className="order-card-body">
                          <div className="order-info-row">
                            <div className="order-info-item">
                              <span className="info-icon">👤</span>
                              <div className="info-content">
                                <span className="info-label">Customer</span>
                                <span className="info-value">{order.user?.name || 'N/A'}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="order-details-grid">
                            <div className="order-detail-item">
                              <span className="detail-icon">💰</span>
                              <div className="detail-content">
                                <span className="detail-label">Total</span>
                                <span className="detail-value order-total">${order.total.toFixed(2)}</span>
                              </div>
                            </div>
                            <div className="order-detail-item">
                              <span className="detail-icon">📦</span>
                              <div className="detail-content">
                                <span className="detail-label">Items</span>
                                <span className="detail-value">{order.order_items?.length || 0}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="order-date-section">
                            <span className="date-icon">📅</span>
                            <span className="order-date">{new Date(order.created_at).toLocaleDateString('en-US', { 
                              year: 'numeric', 
                              month: 'short', 
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}</span>
                          </div>
                        </div>
                        
                        <div className="order-card-footer">
                          <div className="status-update-section">
                            <label className="status-select-label">
                              <span className="status-label-icon">🔄</span>
                              Update Status:
                            </label>
                            <select
                              key={`order-status-${order.id}-${order.status}`}
                              value={order.status}
                              onChange={(e) => {
                                const newStatus = e.target.value;
                                const oldStatus = order.status;
                                if (newStatus === oldStatus) return;
                                
                                if (window.confirm(`Change order #${order.id} status from ${oldStatus.toUpperCase()} to ${newStatus.toUpperCase()}?`)) {
                                  updateOrderStatus(order.id, newStatus);
                                }
                                // The key ensures React resets the select if status doesn't change
                              }}
                              className="order-status-select"
                            >
                              <option value="pending">⏳ Pending</option>
                              <option value="processing">⚙️ Processing</option>
                              <option value="shipped">🚚 Shipped</option>
                              <option value="delivered">✅ Delivered</option>
                              <option value="cancelled">❌ Cancelled</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="no-data-message">No orders available</div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Customers Tab */}
        {activeTab === 'customers' && (
          <div className="customers-tab-container">
            {/* Customer Stats */}
            <div className="customer-stats-grid">
              <div className="analytics-card customer-stat-card stat-total">
                <div className="stat-content">
                  <div className="stat-info">
                    <span className="stat-label">Total Customers</span>
                    <span className="stat-value">{customerStats.totalCustomers}</span>
                  </div>
                  <div className="stat-icon">👥</div>
                </div>
              </div>

              <div className="analytics-card customer-stat-card stat-new">
                <div className="stat-content">
                  <div className="stat-info">
                    <span className="stat-label">New This Month</span>
                    <span className="stat-value stat-value-green">{customerStats.newThisMonth}</span>
                  </div>
                  <div className="stat-icon">📈</div>
                </div>
              </div>

              <div className="analytics-card customer-stat-card stat-active">
                <div className="stat-content">
                  <div className="stat-info">
                    <span className="stat-label">Active Customers</span>
                    <span className="stat-value stat-value-blue">{customerStats.activeCustomers}</span>
                  </div>
                  <div className="stat-icon">✅</div>
                </div>
              </div>
            </div>

            {/* Customer List */}
            <div className="analytics-card customers-list-card">
              <div className="analytics-card-header">
                <h2 className="analytics-title">👥 Customer Directory ({customers.length})</h2>
                <div className="analytics-icon customers-icon">👤</div>
              </div>
              <div className="customers-grid-wrapper">
                {customers.length > 0 ? (
                  <div className="customers-grid">
                    {customers.map((customer) => (
                      <div key={customer.id} className="customer-card">
                        <div className="customer-card-header">
                          <div className="customer-avatar">
                            {customer.name.charAt(0).toUpperCase()}
                          </div>
                          <div className={`customer-role-badge role-${customer.role}`}>
                            {customer.role === 'admin' ? '👑 Admin' : '👤 Customer'}
                          </div>
                        </div>
                        <div className="customer-card-body">
                          <h3 className="customer-name">{customer.name}</h3>
                          <div className="customer-details">
                            <div className="customer-detail-item">
                              <span className="detail-icon">📧</span>
                              <span className="detail-text">{customer.email}</span>
                            </div>
                            <div className="customer-detail-item">
                              <span className="detail-icon">🆔</span>
                              <span className="detail-text">ID: #{customer.id}</span>
                            </div>
                            <div className="customer-detail-item">
                              <span className="detail-icon">📅</span>
                              <span className="detail-text">
                                Joined {new Date(customer.created_at).toLocaleDateString('en-US', { 
                                  year: 'numeric', 
                                  month: 'short', 
                                  day: 'numeric'
                                })}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="no-data-message">No customers found</div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Reviews Tab */}
        {activeTab === 'reviews' && (
          <div className="bg-white rounded-xl shadow-md">
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">⭐ Customer Reviews ({reviews.length})</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {reviews.map((review) => (
                <div key={review.id} className="p-6 hover:bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className="font-semibold text-gray-900">{review.user?.name}</span>
                        <div className="flex">
                          {Array.from({ length: 5 }, (_, i) => (
                            <span key={i} className={i < review.rating ? 'text-yellow-400 text-lg' : 'text-gray-300 text-lg'}>★</span>
                          ))}
                        </div>
                        <span className="text-sm text-gray-500">
                          for {review.product?.name}
                        </span>
                      </div>
                      {review.comment && (
                        <p className="text-gray-700 mb-2 bg-gray-50 p-3 rounded-lg">{review.comment}</p>
                      )}
                      <p className="text-sm text-gray-500">
                        📅 {new Date(review.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteReview(review.id)}
                      className="ml-4 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 text-sm font-medium"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;

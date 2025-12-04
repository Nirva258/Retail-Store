import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { orderAPI } from '../services/api';
import './Orders.css';

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const location = useLocation();

  useEffect(() => {
    fetchOrders();
  }, [currentPage]);

  // Check for order success message
  useEffect(() => {
    if (location.state?.success) {
      const message = location.state?.message || 'Order placed successfully!';
      setSuccessMessage(message);
      setShowSuccessMessage(true);
      // Clear the state to prevent showing message again on refresh
      window.history.replaceState({}, document.title);
      // Auto-hide success message after 5 seconds
      setTimeout(() => {
        setShowSuccessMessage(false);
      }, 5000);
    }
  }, [location.state]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await orderAPI.getOrders({ page: currentPage, limit: 10 });
      setOrders(response.data.orders);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="orders-page">
        <div className="orders-container">
          <div className="orders-loading">
            <div className="loading-spinner-orders"></div>
          </div>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="orders-page">
        <div className="orders-container">
          <div className="no-orders-container">
            <svg className="no-orders-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h2 className="no-orders-title">No Orders Yet</h2>
            <p className="no-orders-message">
              You haven't placed any orders yet. Start shopping to see your order history here!
            </p>
            <Link to="/products" className="shop-now-btn">
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="orders-container">
        {/* Page Header */}
        <div className="orders-page-header">
          <h1 className="orders-page-title">My Orders</h1>
          <p className="orders-page-subtitle">Track and manage your order history</p>
        </div>

        {/* Success Message */}
        {showSuccessMessage && (
          <div className="order-success-banner">
            <div className="order-success-content">
              <svg className="order-success-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="order-success-text">
                <h3 className="order-success-title">Order Placed Successfully!</h3>
                <p className="order-success-message">{successMessage}</p>
              </div>
              <button 
                className="order-success-close"
                onClick={() => setShowSuccessMessage(false)}
                aria-label="Close success message"
              >
                ×
              </button>
            </div>
          </div>
        )}

        {/* Orders List */}
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              {/* Order Header */}
              <div className="order-header">
                <div className="order-header-left">
                  <h3 className="order-id">Order #{order.id}</h3>
                  <p className="order-date">{formatDate(order.created_at)}</p>
                </div>
                <div className="order-header-right">
                  <span className={`order-status ${order.status.toLowerCase()}`}>
                    <svg style={{ width: '16px', height: '16px' }} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                  <div className="order-total-amount">${order.total.toFixed(2)}</div>
                </div>
              </div>

              {/* Order Items Section */}
              <div className="order-items-section">
                <h4 className="order-items-header">
                  Order Items
                  <span className="items-count">({order.order_items.length} items)</span>
                </h4>
                <div className="order-items-list">
                  {order.order_items.map((item) => (
                    <div key={item.id} className="order-item-card">
                      <div className="order-item-image">
                        <img
                          src={item.variant?.product?.image_url || 'https://via.placeholder.com/100x100?text=No+Image'}
                          alt={item.variant?.product?.name || 'Product'}
                          width={100}
                          height={100}
                          loading="lazy"
                        />
                      </div>
                      <div className="order-item-details">
                        <h5 className="order-item-name">
                          {item.variant?.product?.name || 'Product'}
                          {item.variant?.size && (
                            <span className="text-sm text-gray-500 ml-2">(Size: {item.variant.size})</span>
                          )}
                        </h5>
                        <div className="order-item-meta">
                          {item.variant?.color && (
                            <div className="order-item-meta-item">
                              <span className="meta-label">Color:</span>
                              <span>{item.variant.color}</span>
                            </div>
                          )}
                          <div className="order-item-meta-item">
                            <span className="meta-label">Quantity:</span>
                            <span>{item.quantity}</span>
                          </div>
                          <div className="order-item-meta-item">
                            <span className="meta-label">Price:</span>
                            <span>${item.price.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                      <div className="order-item-price-section">
                        <div className="order-item-quantity">Qty: {item.quantity}</div>
                        <div className="order-item-total">${(item.price * item.quantity).toFixed(2)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Summary Section */}
              <div className="order-summary-section">
                {/* Order Details */}
                <div className="order-details-box">
                  <h4 className="order-details-title">
                    <svg style={{ width: '20px', height: '20px' }} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                      <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                    </svg>
                    Order Details
                  </h4>
                  <div className="order-details-list">
                    <div className="order-detail-row">
                      <span className="detail-label">Items</span>
                      <span className="detail-value">{order.order_items.length}</span>
                    </div>
                    <div className="order-detail-row">
                      <span className="detail-label">Subtotal</span>
                      <span className="detail-value">${order.total.toFixed(2)}</span>
                    </div>
                    <div className="order-detail-row">
                      <span className="detail-label">Shipping</span>
                      <span className="detail-value">FREE</span>
                    </div>
                    <div className="order-detail-row">
                      <span className="detail-label">Tax</span>
                      <span className="detail-value">${(order.total * 0.13).toFixed(2)}</span>
                    </div>
                    <div className="order-detail-row total">
                      <span className="detail-label">Total Paid</span>
                      <span className="detail-value">${(order.total * 1.13).toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Payment Info */}
                <div className="payment-info-box">
                  <h4 className="payment-info-title">
                    <svg style={{ width: '20px', height: '20px' }} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                      <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
                    </svg>
                    Payment Info
                  </h4>
                  <div className="payment-method">
                    <div className="payment-icon">
                      <svg fill="currentColor" viewBox="0 0 20 20">
                        <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                        <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="payment-details">
                      <div className="payment-type">Credit Card</div>
                      <div className="payment-status">Payment Successful</div>
                    </div>
                  </div>
                  <div className="transaction-id">
                    <span className="transaction-label">Transaction ID:</span>
                    <span className="transaction-value">TXN{order.id.toString().padStart(8, '0')}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="orders-pagination">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="pagination-btn-orders"
            >
              Previous
            </button>
            <span className="pagination-info">
              Page {currentPage} of {pagination.totalPages}
            </span>
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === pagination.totalPages}
              className="pagination-btn-orders"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Orders;

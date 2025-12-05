import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { orderAPI } from '../services/api';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { showError, showSuccess } from '../utils/notifications';
import './Checkout.css';

function Checkout() {
  const [loading, setLoading] = useState(false);
  const [orderCompleted, setOrderCompleted] = useState(false);
  const [orderData, setOrderData] = useState({
    payment_method: 'credit_card'
  });
  const [errors, setErrors] = useState({});

  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Only redirect if cart is empty AND we haven't just completed an order
    if (!orderCompleted && cartItems !== null && cartItems !== undefined && cartItems.length === 0) {
      setTimeout(() => navigate('/cart'), 1000); // Small delay to show message
    }
  }, [cartItems, cartTotal, user, navigate, orderCompleted]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setOrderData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!orderData.payment_method) {
      newErrors.payment_method = 'Payment method is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      const response = await orderAPI.createOrder(orderData);
      
      // Mark order as completed to prevent empty cart redirect
      setOrderCompleted(true);
      
      // Clear cart after successful order
      await clearCart();
      
      // Show success toast
      showSuccess('Order placed successfully!');
      
      // Redirect to orders page with success message
      setTimeout(() => {
        navigate('/orders', {
          state: { 
            order: response.data.order,
            payment: response.data.payment,
            success: true,
            message: 'Order placed successfully!'
          }
        });
      }, 1000);
    } catch (error) {
      console.error('Error creating order:', error);
      showError(error.response?.data?.error || 'Failed to create order. Please try again.');
      setLoading(false);
    }
  };

  // Show loading or empty message
  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="checkout">
        <div className="checkout-wrap">
          <div className="empty-msg">
            <svg className="empty-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <h2 className="empty-title">Your Cart is Empty</h2>
            <p className="empty-text">Add some items to your cart before checking out.</p>
            <p className="redirect-text">Redirecting to cart page...</p>
            <a href="/products" className="shop-btn">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '20px', height: '20px', marginRight: '8px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              Continue Shopping
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout">
      <div className="checkout-wrap">
        <div className="checkout-top">
          <h1 className="checkout-title">Checkout</h1>
          <p className="checkout-subtitle">Complete your purchase securely</p>
        </div>

        <div className="checkout-layout">
          {/* Payment Section */}
          <div className="payment">
            <h2 className="payment-title">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              Payment Information
            </h2>
            
            {/* Demo Mode Alert */}
            <div className="demo-alert">
              <div className="demo-title">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Demo Mode - Test Payment
              </div>
              <p className="demo-msg">
                This is a simulated payment. Use any test credit card details. Your order will be processed instantly.
              </p>
            </div>
            
            <form onSubmit={handleSubmit} className="pay-form">
              {/* Payment Method */}
              <div className="input-box">
                <label className="label">
                  Payment Method
                </label>
                <select
                  name="payment_method"
                  value={orderData.payment_method}
                  onChange={handleInputChange}
                  className={`input ${errors.payment_method ? 'error' : ''}`}
                >
                  <option value="credit_card">Credit Card</option>
                  <option value="debit_card">Debit Card</option>
                  <option value="paypal">PayPal</option>
                </select>
                {errors.payment_method && (
                  <p className="error-msg">{errors.payment_method}</p>
                )}
              </div>

              {/* Simulated Card Details */}
              <div className="card-box">
                <div className="input-box">
                  <label className="label">
                    Card Number
                  </label>
                  <input
                    type="text"
                    value="**** **** **** 1234"
                    disabled
                    className="input demo-input"
                    placeholder="Simulated card number"
                  />
                </div>
                
                <div className="form-row">
                  <div className="input-box">
                    <label className="label">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      value="12/25"
                      disabled
                      className="input demo-input"
                      placeholder="MM/YY"
                    />
                  </div>
                  
                  <div className="input-box">
                    <label className="label">
                      CVV
                    </label>
                    <input
                      type="text"
                      value="***"
                      disabled
                      className="input demo-input"
                      placeholder="CVV"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="order-btn"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Processing...
                  </>
                ) : (
                  <>
                    Complete Order
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '20px', height: '20px', marginLeft: '8px' }}>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="order-box">
            <h2 className="order-title">Order Summary</h2>
            
            {/* Customer Info */}
            <div className="customer-box">
              <h3 className="subtitle">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '20px', height: '20px' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Customer Information
              </h3>
              <div className="customer-info">
                <p><strong>Name:</strong> {user?.name}</p>
                <p><strong>Email:</strong> {user?.email}</p>
              </div>
            </div>

            {/* Items */}
            <div className="items-section">
              <h3 className="subtitle">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '20px', height: '20px' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                Items ({cartItems.length})
              </h3>
              <div className="order-items">
                {cartItems.map((item) => {
                  const product = item.variant?.product || item.product;
                  const price = item.variant?.price || product?.price || 0;
                  const variant = item.variant;
                  
                  return (
                    <div key={item.id} className="order-row">
                      <img
                        src={product?.image_url || 'https://via.placeholder.com/60x60?text=No+Image'}
                        alt={product?.name || 'Product'}
                        className="order-img"
                      />
                      <div className="order-info">
                        <p className="order-name">
                          {product?.name}
                        </p>
                        <p className="order-details">
                          {variant?.size && <span>Size: {variant.size}</span>}
                          {variant?.size && variant?.color && <span> | </span>}
                          {variant?.color && <span>Color: {variant.color}</span>}
                          {(variant?.size || variant?.color) && <span> | </span>}
                          <span>Qty: {item.quantity} × ${price.toFixed(2)}</span>
                        </p>
                      </div>
                      <div className="order-price">
                        ${(price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Total */}
            <div className="totals">
              <div className="total-row">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="total-row">
                <span>Shipping</span>
                <span className="free">FREE</span>
              </div>
              <div className="total-row">
                <span>Tax</span>
                <span>$0.00</span>
              </div>
              <div className="total-final">
                <span>Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Security Notice */}
            <div className="security">
              <svg fill="currentColor" viewBox="0 0 20 20" style={{ width: '20px', height: '20px' }}>
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
              <div>
                <h3 className="security-title">Secure Checkout</h3>
                <p className="security-text">Your payment information is encrypted and secure.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;

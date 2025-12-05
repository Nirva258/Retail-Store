import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { confirm, showSuccess } from '../utils/notifications';
import './Cart.css';

function Cart() {
  const { cartItems, cartTotal, loading, updateCartItem, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  const handleQuantityChange = async (variantId, newQuantity) => {
    if (newQuantity <= 0) {
      await removeFromCart(variantId);
    } else {
      await updateCartItem(variantId, newQuantity);
    }
  };

  const handleRemoveItem = async (variantId) => {
    const confirmed = await confirm('Are you sure you want to remove this item from your cart?', 'Remove Item');
    if (confirmed) {
      await removeFromCart(variantId);
      showSuccess('Item removed from cart');
    }
  };

  const handleClearCart = async () => {
    const confirmed = await confirm('Are you sure you want to clear your entire cart?', 'Clear Cart');
    if (confirmed) {
      await clearCart();
      showSuccess('Cart cleared');
    }
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (loading) {
    return (
      <div className="cart">
        <div className="cart-wrap">
          <div className="loading">
            <div className="spinner"></div>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="cart">
        <div className="cart-wrap">
          <div className="empty">
            <svg className="empty-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
            </svg>
            <h1 className="empty-title">Your Cart is Empty</h1>
            <p className="empty-msg">
              Looks like you haven't added any items to your cart yet. Start shopping to find amazing products!
            </p>
            <Link to="/products" className="shop-btn">
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="cart-wrap">
        {/* Page Header */}
        <div className="cart-top">
          <h1 className="cart-title">Shopping Cart</h1>
          <p className="cart-subtitle">Review your items and proceed to checkout</p>
        </div>

        {/* Cart Layout */}
        <div className="cart-layout">
          {/* Cart Items Section */}
          <div className="items">
            <div className="items-top">
              <h2 className="items-title">
                Cart Items ({cartItems.length})
              </h2>
              <button onClick={handleClearCart} className="clear-btn">
                Clear Cart
              </button>
            </div>

            {/* Cart Items */}
            {cartItems.map((item) => (
              <div key={item.id} className="item">
                <div className="item-img">
                  <img
                    src={item.variant?.product?.image_url || 'https://via.placeholder.com/150x150?text=No+Image'}
                    alt={item.variant?.product?.name || 'Product'}
                    width={150}
                    height={150}
                    loading="lazy"
                  />
                </div>

                <div className="item-info">
                  <h3 className="item-name">
                    {item.variant?.product?.name || 'Product'}
                  </h3>

                  <div className="item-meta">
                    {item.variant?.size && (
                      <div className="meta-item">
                        <span className="label">Size:</span>
                        <span>{item.variant.size}</span>
                      </div>
                    )}
                    {item.variant?.color && (
                      <div className="meta-item">
                        <span className="label">Color:</span>
                        <span>{item.variant.color}</span>
                      </div>
                    )}
                    <div className="meta-item">
                      <span className="label">Stock:</span>
                      <span>{item.variant?.stock || 0} available</span>
                    </div>
                  </div>

                  <p style={{ fontSize: '0.875rem', color: '#6B7280', marginTop: '0.5rem' }}>
                    {item.variant?.product?.description || ''}
                  </p>
                </div>

                <div className="item-actions">
                  <div>
                    <div className="item-price">
                      ${((item.variant?.price || item.variant?.product?.price || 0) * item.quantity).toFixed(2)}
                    </div>
                    <div className="unit-price">
                      ${(item.variant?.price || item.variant?.product?.price || 0).toFixed(2)} each
                    </div>
                  </div>

                  <div className="qty">
                    <button
                      onClick={() => handleQuantityChange(item.variant_id, item.quantity - 1)}
                      className="qty-btn"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button
                      onClick={() => handleQuantityChange(item.variant_id, item.quantity + 1)}
                      disabled={item.quantity >= (item.variant?.stock || 0)}
                      className="qty-btn"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => handleRemoveItem(item.variant_id)}
                    className="remove-btn"
                  >
                    <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Summary Section */}
          <div className="summary">
            <h2 className="summary-title">Order Summary</h2>

            <div className="summary-row">
              <span className="summary-label">Items ({cartItems.length})</span>
              <span className="summary-value">${cartTotal.toFixed(2)}</span>
            </div>

            <div className="summary-row">
              <span className="summary-label">Shipping</span>
              <span className="summary-value">FREE</span>
            </div>

            <div className="summary-row">
              <span className="summary-label">Tax (Estimated)</span>
              <span className="summary-value">${(cartTotal * 0.13).toFixed(2)}</span>
            </div>

            <div className="summary-row summary-total">
              <span className="summary-label">Total</span>
              <span className="summary-value">${(cartTotal * 1.13).toFixed(2)}</span>
            </div>

            <button onClick={handleCheckout} className="checkout-btn">
              Proceed to Checkout
            </button>

            <Link to="/products" className="shop-link">
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;

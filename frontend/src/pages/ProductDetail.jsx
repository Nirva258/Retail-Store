import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productAPI, reviewAPI } from '../services/api';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import './ProductDetail.css';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [reviewLoading, setReviewLoading] = useState(false);
  const [addingToCart, setAddingToCart] = useState(false);
  const [recommendations, setRecommendations] = useState([]);

  const { addToCart } = useCart();
  const { isAuthenticated, user } = useAuth();

  useEffect(() => {
    console.log('ProductDetail Component Mounted! Product ID:', id);
    console.log('Auth Status:', isAuthenticated);
    fetchProduct();
    fetchReviews();
    fetchRecommendations();
  }, [id]);

  useEffect(() => {
    console.log('Product Updated:', product);
    console.log('Selected Variant:', selectedVariant);
  }, [product, selectedVariant]);

  const fetchProduct = async () => {
    try {
      const response = await productAPI.getProduct(id);
      setProduct(response.data);
      
      // Auto-select first available variant
      if (response.data.variants && response.data.variants.length > 0) {
        const firstAvailable = response.data.variants.find(v => v.stock > 0);
        if (firstAvailable) {
          setSelectedVariant(firstAvailable);
        } else {
          setSelectedVariant(response.data.variants[0]); // Select first even if out of stock
        }
      }
    } catch (error) {
      console.error('Error fetching product:', error);
      navigate('/products');
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const response = await reviewAPI.getProductReviews(id, { limit: 10 });
      setReviews(response.data.reviews);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  const fetchRecommendations = async () => {
    try {
      const response = await productAPI.getRecommendations(id, 4);
      setRecommendations(response.data.recommendations);
    } catch (error) {
      console.error('Error fetching recommendations:', error);
    }
  };

  const handleAddToCart = async () => {
    console.log('Add to Cart clicked!'); // Debug
    console.log('isAuthenticated:', isAuthenticated);
    console.log('selectedVariant:', selectedVariant);
    console.log('quantity:', quantity);
    
    if (!isAuthenticated) {
      console.log('Not authenticated, redirecting...');
      alert('Please login to add items to cart');
      navigate('/login');
      return;
    }

    if (!selectedVariant) {
      console.log('No variant selected');
      alert('Please select a size');
      return;
    }

    if (selectedVariant.stock <= 0) {
      console.log('Out of stock');
      alert('This size is currently out of stock');
      return;
    }

    console.log('Adding to cart - Variant ID:', selectedVariant.id, 'Quantity:', quantity);
    
    setAddingToCart(true);
    try {
      const result = await addToCart(selectedVariant.id, quantity);
      console.log('Add to cart result:', result);
      
      if (result.success) {
        alert('Product added to cart!');
        setQuantity(1); // Reset quantity
        console.log('Item added successfully!');
      } else {
        alert(result.error || 'Failed to add item to cart');
        console.error('Failed to add:', result.error);
      }
    } catch (error) {
      console.error('Error in handleAddToCart:', error);
      alert('An error occurred. Please check console for details.');
    } finally {
      setAddingToCart(false);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert('Please login to submit a review');
      navigate('/login');
      return;
    }

    setReviewLoading(true);
    try {
      await reviewAPI.createReview({
        product_id: parseInt(id),
        rating: reviewForm.rating,
        comment: reviewForm.comment
      });
      
      setReviewForm({ rating: 5, comment: '' });
      setShowReviewForm(false);
      fetchReviews();
      alert('Review submitted successfully!');
    } catch (error) {
      console.error('Error submitting review:', error);
      alert(error.response?.data?.error || 'Failed to submit review');
    } finally {
      setReviewLoading(false);
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-300'}>
        ★
      </span>
    ));
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="product-detail-page">
        <div className="product-detail-container">
          <div className="product-loading">
            <div className="loading-spinner-product"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-detail-page">
        <div className="product-detail-container">
          <div style={{ textAlign: 'center', padding: '4rem' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: '800', color: '#111827', marginBottom: '1rem' }}>
              Product not found
            </h1>
            <button
              onClick={() => navigate('/products')}
              style={{ 
                padding: '1rem 2rem', 
                background: '#f59e0b', 
                color: 'white', 
                border: 'none', 
                borderRadius: '12px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Back to Products
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <div className="product-detail-container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <ol className="breadcrumb-list">
            <li>
              <button onClick={() => navigate('/')} className="breadcrumb-link" aria-label="Go to home page">
                Home
              </button>
            </li>
            <li>
              <button onClick={() => navigate('/products')} className="breadcrumb-link" aria-label="Go to products page">
                Products
              </button>
            </li>
            <li className="breadcrumb-current" title={product.name}>{product.name}</li>
          </ol>
        </nav>

        {/* Product Layout */}
        <div className="product-layout">
          {/* Product Image */}
          <div className="product-image-section">
            <img
              src={product.image_url || 'https://via.placeholder.com/600x600?text=No+Image'}
              alt={product.name}
              className="product-main-image"
            />
          </div>

          {/* Product Info */}
          <div className="product-info-section">
            <h1 className="product-title">{product.name}</h1>
            
            <div className="product-rating-row">
              <div className="product-stars">
                {renderStars(Math.round(product.averageRating || 0))}
              </div>
              <span className="product-rating-text">
                {(product.averageRating || 0).toFixed(1)} ({product.reviewCount || 0} reviews)
              </span>
            </div>

            <p className="product-description">{product.description}</p>

            <div className="product-price">
              ${selectedVariant?.price || product.price}
            </div>

            <div className="product-meta">
              <div className="product-meta-item">
                <span className="product-meta-label">Category</span>
                <span className="product-meta-value">{product.category}</span>
              </div>
              {selectedVariant?.color && (
                <div className="product-meta-item">
                  <span className="product-meta-label">Color</span>
                  <span className="product-meta-value">{selectedVariant.color}</span>
                </div>
              )}
              <div className="product-meta-item">
                <span className="product-meta-label">Stock</span>
                <span className={`product-meta-value ${
                  !selectedVariant ? 'stock-out' :
                  selectedVariant.stock > 10 ? 'stock-in-stock' : 
                  selectedVariant.stock > 0 ? 'stock-low' : 
                  'stock-out'
                }`}>
                  {!selectedVariant 
                    ? 'Select a size' 
                    : selectedVariant.stock > 0 
                      ? `${selectedVariant.stock} available` 
                      : 'Out of stock'}
                </span>
              </div>
              <div className="product-meta-item">
                <span className="product-meta-label">Total Stock</span>
                <span className="product-meta-value">{product.totalStock || 0}</span>
              </div>
            </div>

            {/* Size Selector */}
            {product.variants && product.variants.length > 0 && (
              <div className="size-selector-section">
                <label className="size-selector-label">Select Size:</label>
                <div className="size-options">
                  {product.variants.map((variant) => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedVariant(variant)}
                      disabled={variant.stock === 0}
                      className={`size-button ${selectedVariant?.id === variant.id ? 'selected' : ''}`}
                      aria-label={`Size ${variant.size} ${variant.stock === 0 ? '(Out of stock)' : `(${variant.stock} available)`}`}
                    >
                      {variant.size}
                      <div className="size-stock-indicator">
                        {variant.stock === 0 ? '✗ Out' : `✓ ${variant.stock}`}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="quantity-selector">
              <label className="quantity-label">Quantity:</label>
              <div className="quantity-controls-detail">
                <button
                  onClick={() => {
                    console.log('Decrease clicked');
                    setQuantity(Math.max(1, quantity - 1));
                  }}
                  className="quantity-btn-detail"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="quantity-value-detail">{quantity}</span>
                <button
                  onClick={() => {
                    console.log('Increase clicked, current quantity:', quantity, 'stock:', selectedVariant?.stock);
                    if (selectedVariant && quantity < selectedVariant.stock) {
                      setQuantity(quantity + 1);
                      console.log('New quantity:', quantity + 1);
                    } else {
                      console.log('Cannot increase - at max stock or no variant selected');
                    }
                  }}
                  disabled={!selectedVariant || quantity >= (selectedVariant?.stock || 0)}
                  className="quantity-btn-detail"
                  aria-label="Increase quantity"
                  title={!selectedVariant ? 'Select a size first' : quantity >= (selectedVariant?.stock || 0) ? `Max stock: ${selectedVariant?.stock}` : 'Increase quantity'}
                >
                  +
                </button>
              </div>
              <p style={{ fontSize: '0.875rem', color: '#6B7280', marginTop: '0.5rem' }}>
                {selectedVariant ? `Max available: ${selectedVariant.stock}` : 'Select a size to see availability'}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="product-actions">
              <button
                onClick={(e) => {
                  console.log('BUTTON CLICKED! Event:', e);
                  console.log('selectedVariant:', selectedVariant);
                  console.log('addingToCart:', addingToCart);
                  handleAddToCart();
                }}
                disabled={!selectedVariant || selectedVariant.stock === 0 || addingToCart}
                className="add-to-cart-btn-detail"
                style={{ position: 'relative' }}
              >
                {addingToCart ? (
                  <>
                    <span style={{ marginRight: '8px' }}>Adding...</span>
                    <div style={{ 
                      width: '20px', 
                      height: '20px', 
                      border: '2px solid white', 
                      borderTopColor: 'transparent',
                      borderRadius: '50%',
                      animation: 'spin 0.6s linear infinite'
                    }}></div>
                  </>
                ) : (
                  <>
                    <svg style={{ width: '24px', height: '24px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    {!selectedVariant ? 'Select a Size' : selectedVariant.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="reviews-section">
          <div className="reviews-header">
            <h2 className="reviews-title">Customer Reviews</h2>
            {isAuthenticated && !showReviewForm && (
              <button
                onClick={() => setShowReviewForm(true)}
                className="write-review-btn"
              >
                Write a Review
              </button>
            )}
          </div>

          {/* Review Form */}
          {showReviewForm && (
            <form onSubmit={handleSubmitReview} className="review-form">
              <h3 className="review-form-title">Write Your Review</h3>
              
              <div className="form-group">
                <label className="form-label">Rating</label>
                <div className="rating-stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      onClick={() => setReviewForm({ ...reviewForm, rating: star })}
                      className={`rating-star ${star <= reviewForm.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Comment</label>
                <textarea
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                  required
                  placeholder="Share your thoughts about this product..."
                  className="form-textarea"
                />
              </div>

              <div className="form-actions">
                <button type="submit" disabled={reviewLoading} className="submit-review-btn">
                  {reviewLoading ? 'Submitting...' : 'Submit Review'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowReviewForm(false)}
                  className="cancel-review-btn"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* Reviews List */}
          {reviews.length === 0 ? (
            <p className="no-reviews">
              No reviews yet. Be the first to review this product!
            </p>
          ) : (
            reviews.map((review) => (
              <div key={review.id} className="review-card">
                <div className="review-header">
                  <div className="review-user-info">
                    <span className="review-user-name">{review.user.name}</span>
                    <span className="review-date">{formatDate(review.created_at)}</span>
                  </div>
                  <div className="review-rating">
                    {renderStars(review.rating)}
                  </div>
                </div>
                <p className="review-comment">{review.comment}</p>
              </div>
            ))
          )}
        </div>

        {/* Recommendations Section */}
        {recommendations.length > 0 && (
          <div className="recommendations-section">
            <h2 className="recommendations-title">You May Also Like</h2>
            <div className="recommendations-grid">
              {recommendations.map((recProduct) => (
                <div key={recProduct.id} className="recommendation-card" onClick={() => navigate(`/products/${recProduct.id}`)}>
                  <img src={recProduct.image_url || 'https://via.placeholder.com/200'} alt={recProduct.name} />
                  <div className="recommendation-info">
                    <h3>{recProduct.name}</h3>
                    <p className="recommendation-price">${recProduct.price?.toFixed(2)}</p>
                    {recProduct.averageRating > 0 && (
                      <div className="recommendation-rating">
                        <span>Rating: {recProduct.averageRating.toFixed(1)}</span>
                        <span className="review-count">({recProduct.reviewCount} reviews)</span>
                      </div>
                    )}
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

export default ProductDetail;

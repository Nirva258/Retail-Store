import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { productAPI } from '../services/api';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { generateId, announceToScreenReader, ariaLabels } from '../utils/accessibility';
import { showError, showSuccess, showWarning } from '../utils/notifications';
import './Products.css';

function Products() {
  const location = useLocation();
  const [itemList, setItemList] = useState([]);
  const [catList, setCatList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [productsSectionId] = useState(() => generateId('products-section'));
  const [filtersId] = useState(() => generateId('product-filters'));
  const [pageInfo, setPageInfo] = useState({});
  
  // Filters
  const [searchText, setSearchText] = useState('');
  const [searchQuery, setSearchQuery] = useState(''); // Debounced search
  const [activeCat, setActiveCat] = useState('All');
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [sortField, setSortField] = useState('created_at');
  const [sortDir, setSortDir] = useState('desc');
  
  // Pagination
  const [pageNum, setPageNum] = useState(1);
  const itemsPerPage = 12;

  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  // Read category from URL on mount
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryParam = params.get('category');
    if (categoryParam) {
      // URLSearchParams.get() automatically decodes the value
      setActiveCat(categoryParam);
    }
  }, [location.search]);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(searchText);
      setPageNum(1); // Reset to first page on new search
    }, 500); // 500ms debounce

    return () => clearTimeout(timer);
  }, [searchText]);

  useEffect(() => {
    loadItems();
    loadCats();
  }, [pageNum, searchQuery, activeCat, priceMin, priceMax, sortField, sortDir]);

  const loadItems = async () => {
    setIsLoading(true);
    try {
      // Validate price filters
      const minPriceNum = priceMin ? parseFloat(priceMin) : null;
      const maxPriceNum = priceMax ? parseFloat(priceMax) : null;
      
      // Ensure prices are valid and non-negative
      const validMinPrice = minPriceNum !== null && minPriceNum >= 0 ? minPriceNum : undefined;
      const validMaxPrice = maxPriceNum !== null && maxPriceNum >= 0 ? maxPriceNum : undefined;
      
      // Ensure maxPrice >= minPrice if both are set
      const finalMinPrice = validMinPrice !== undefined ? validMinPrice : undefined;
      const finalMaxPrice = (validMaxPrice !== undefined && 
                            (finalMinPrice === undefined || validMaxPrice >= finalMinPrice)) 
                            ? validMaxPrice : undefined;

      const params = {
        page: pageNum,
        limit: itemsPerPage,
        search: searchQuery.trim() || undefined, // Use debounced search query
        category: activeCat !== 'All' ? activeCat : undefined,
        minPrice: finalMinPrice,
        maxPrice: finalMaxPrice,
        sortBy: sortField,
        sortOrder: sortDir
      };

      const response = await productAPI.getProducts(params);
      
      // Calculate totalStock for each product from its variants
      const productsWithStock = response.data.products.map(product => ({
        ...product,
        totalStock: product.variants?.reduce((sum, variant) => sum + (variant.stock || 0), 0) || 0
      }));
      
      setItemList(productsWithStock);
      setPageInfo(response.data.pagination);
    } catch (error) {
      console.error('Error loading items:', error);
      // Show sample products when API fails
      setItemList(getSampleData());
      setPageInfo({
        currentPage: 1,
        totalPages: 1,
        totalItems: getSampleData().length
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getSampleData = () => {
    return [
      {
        id: 1,
        name: "Elegant Summer Dress",
        description: "Beautiful floral summer dress perfect for any occasion",
        price: 89.99,
        image_url: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=300&h=400&fit=crop",
        category: "Dresses",
        stock: 15,
        averageRating: 4.5,
        reviewCount: 23
      },
      {
        id: 2,
        name: "Casual Linen Blouse",
        description: "Comfortable and stylish linen blouse for everyday wear",
        price: 65.99,
        image_url: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=400&fit=crop",
        category: "Tops",
        stock: 8,
        averageRating: 4.2,
        reviewCount: 18
      },
      {
        id: 3,
        name: "Wide-Leg Trousers",
        description: "Trendy wide-leg trousers in premium fabric",
        price: 120.99,
        image_url: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=400&fit=crop",
        category: "Bottoms",
        stock: 12,
        averageRating: 4.7,
        reviewCount: 31
      },
      {
        id: 4,
        name: "Denim Jacket",
        description: "Classic denim jacket with modern fit",
        price: 95.99,
        image_url: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=400&fit=crop",
        category: "Outerwear",
        stock: 6,
        averageRating: 4.3,
        reviewCount: 27
      },
      {
        id: 5,
        name: "Silk Scarf",
        description: "Luxurious silk scarf with elegant pattern",
        price: 45.99,
        image_url: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=300&h=400&fit=crop",
        category: "Accessories",
        stock: 20,
        averageRating: 4.8,
        reviewCount: 15
      },
      {
        id: 6,
        name: "Leather Handbag",
        description: "Premium leather handbag with multiple compartments",
        price: 180.99,
        image_url: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=400&fit=crop",
        category: "Accessories",
        stock: 4,
        averageRating: 4.6,
        reviewCount: 42
      },
      {
        id: 7,
        name: "Knit Sweater",
        description: "Cozy knit sweater perfect for cooler weather",
        price: 75.99,
        image_url: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=400&fit=crop",
        category: "Tops",
        stock: 10,
        averageRating: 4.4,
        reviewCount: 19
      },
      {
        id: 8,
        name: "Maxi Skirt",
        description: "Elegant maxi skirt with flowing silhouette",
        price: 85.99,
        image_url: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=400&fit=crop",
        category: "Bottoms",
        stock: 7,
        averageRating: 4.1,
        reviewCount: 12
      }
    ];
  };

  const loadCats = async () => {
    try {
      const response = await productAPI.getCategories();
      setCatList(response.data);
    } catch (error) {
      console.error('Error loading categories:', error);
      // Show sample categories when API fails
      setCatList(['Dresses', 'Tops', 'Bottoms', 'Outerwear', 'Accessories']);
    }
  };

  const addItemToCart = async (product) => {
    if (!isAuthenticated) {
      showWarning('Please login to add items to cart');
      return;
    }

    // If product has variants, use the first available one
    // For full variant selection, user should visit product detail page
    if (product.variants && product.variants.length > 0) {
      // Find first variant with stock
      const availableVariant = product.variants.find(v => v.stock > 0);
      
      if (!availableVariant) {
        showError('This product is currently out of stock');
        return;
      }

      const result = await addToCart(availableVariant.id, 1);
      
      if (result.success) {
        announceToScreenReader('Item added to cart');
        showSuccess('Product added to cart!');
      } else {
        showError(result.error || 'Failed to add item to cart');
      }
    } else {
      showError('This product is not available. Please try another product.');
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Trigger search immediately on form submit
    setSearchQuery(searchText.trim());
    setPageNum(1);
  };

  const applyFilters = () => {
    setPageNum(1);
    loadItems();
  };

  const handlePageChange = (page) => {
    setPageNum(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isLoading) {
    return (
      <div className="shop-page">
        <div className="page-container">
          <div className="loading">
            <div className="spinner"></div>
            <p className="loading-msg">Loading products...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="shop-page">
      <div className="page-container">
        {/* Header */}
        <div className="page-top">
          <h1 className="main-title">Find Your Style</h1>
          <p className="sub-title">
            Shop by category and discover looks that suit your mood, fit any occasion, and elevate your daily routine.
          </p>
        </div>

        {/* Category Pills */}
        <div className="cat-buttons">
          <button
            onClick={() => {
              setActiveCat('All');
              setPageNum(1);
            }}
            className={`cat-btn ${activeCat === 'All' ? 'active' : ''}`}
            aria-label="Show all products"
          >
            All
          </button>
          {catList.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCat(category);
                setPageNum(1);
              }}
              className={`cat-btn ${activeCat === category ? 'active' : ''}`}
              aria-label={`Filter by ${category}`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Search and Filters */}
        <div className="filter-box">
          <form onSubmit={handleSearch}>
            {/* Search */}
            <div className="search-area">
              <label htmlFor="search">Search Products</label>
              <div className="search-wrapper">
                <input
                  type="text"
                  id="search"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Search by name or description..."
                  aria-label="Search products"
                />
                <button type="submit" className="search-btn">
                  Search
                </button>
              </div>
            </div>

            {/* Filters */}
            <div className="filter-row">
              <div className="input-group">
                <label htmlFor="category">Category</label>
                <select
                  id="category"
                  value={activeCat}
                  onChange={(e) => {
                    setActiveCat(e.target.value);
                    setPageNum(1);
                  }}
                >
                  <option value="All">All Categories</option>
                  {catList.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="input-group">
                <label htmlFor="minPrice">Min Price</label>
                <input
                  type="number"
                  id="minPrice"
                  min="0"
                  step="0.01"
                  value={priceMin}
                  onChange={(e) => {
                    const value = e.target.value;
                    // Allow empty string or valid positive number
                    if (value === '' || (parseFloat(value) >= 0 && !isNaN(parseFloat(value)))) {
                      setPriceMin(value);
                    }
                  }}
                  placeholder="0"
                />
              </div>

              <div className="input-group">
                <label htmlFor="maxPrice">Max Price</label>
                <input
                  type="number"
                  id="maxPrice"
                  min={priceMin ? parseFloat(priceMin) : 0}
                  step="0.01"
                  value={priceMax}
                  onChange={(e) => {
                    const value = e.target.value;
                    // Allow empty string or valid positive number
                    if (value === '' || (parseFloat(value) >= 0 && !isNaN(parseFloat(value)))) {
                      setPriceMax(value);
                    }
                  }}
                  placeholder="1000"
                />
                {priceMin && priceMax && parseFloat(priceMax) < parseFloat(priceMin) && (
                  <p style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                    Max price must be greater than or equal to min price
                  </p>
                )}
              </div>

              <div className="input-group">
                <label htmlFor="sortBy">Sort By</label>
                <select
                  id="sortBy"
                  value={sortField}
                  onChange={(e) => {
                    setSortField(e.target.value);
                    setPageNum(1);
                  }}
                >
                  <option value="created_at">Newest</option>
                  <option value="price">Price</option>
                  <option value="name">Name</option>
                </select>
              </div>
            </div>

            <div className="filter-buttons">
              <button
                type="button"
                onClick={() => {
                  setSearchText('');
                  setActiveCat('All');
                  setPriceMin('');
                  setPriceMax('');
                  setSortField('created_at');
                  setSortDir('desc');
                  setPageNum(1);
                }}
                className="clear-btn"
              >
                Clear Filters
              </button>
              
              <div className="sort-wrapper">
                <span>Sort Order:</span>
                <button
                  type="button"
                  onClick={() => {
                    setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
                    setPageNum(1);
                  }}
                  className="sort-btn"
                >
                  {sortDir === 'asc' ? '↑ Ascending' : '↓ Descending'}
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Products Grid */}
        <div className="items-grid">
          {itemList.length === 0 ? (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem' }}>
              <p style={{ fontSize: '1.25rem', color: '#6B7280' }}>No products found matching your criteria.</p>
            </div>
          ) : (
            itemList.map((product) => (
              <div key={product.id} className="item-card">
                <Link to={`/products/${product.id}`} style={{ textDecoration: 'none' }}>
                  <div className="item-img-box">
                    <img
                      src={product.image_url || 'https://via.placeholder.com/300x300?text=No+Image'}
                      alt={product.name}
                      className="item-img"
                      width={300}
                      height={300}
                      loading="lazy"
                      fetchPriority="low"
                    />
                  </div>
                  <div className="item-details">
                    <p className="item-cat">{product.category}</p>
                    <h3 className="item-name">{product.name}</h3>
                    
                    {/* Show available sizes if variants exist */}
                    {product.variants && product.variants.length > 0 && (
                      <p style={{ fontSize: '0.85rem', color: '#6B7280', marginBottom: '0.5rem' }}>
                        Sizes: {product.variants
                          .filter(v => v.stock > 0)
                          .map(v => v.size)
                          .filter((v, i, arr) => arr.indexOf(v) === i)
                          .join(', ') || 'Out of Stock'}
                      </p>
                    )}
                    
                    <p className="item-price">${typeof product.price === 'number' ? product.price.toFixed(2) : product.price}</p>
                    
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (product.totalStock > 0) {
                          addItemToCart(product);
                        } else {
                          showError('This product is out of stock');
                        }
                      }}
                      disabled={product.totalStock === 0}
                      className="cart-btn"
                      aria-label={`Add ${product.name} to cart`}
                    >
                      {product.totalStock === 0 ? 'Out of Stock' : (
                        <>
                          Add to Cart
                          <svg style={{ width: '20px', height: '20px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                        </>
                      )}
                    </button>
                  </div>
                </Link>
              </div>
            ))
          )}
        </div>

        {/* Pagination */}
        {pageInfo.totalPages > 1 && (
          <div className="pages">
            <button
              onClick={() => handlePageChange(pageNum - 1)}
              disabled={pageNum === 1}
              className="page-btn"
            >
              Previous
            </button>
            
            <span className="pagination-info">
              Page {pageNum} of {pageInfo.totalPages || 1}
            </span>
            
            <button
              onClick={() => handlePageChange(pageNum + 1)}
              disabled={pageNum === (pageInfo.totalPages || 1)}
              className="page-btn"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Products;
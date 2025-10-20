import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productAPI } from '../services/api';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { generateId, announceToScreenReader, ariaLabels } from '../utils/accessibility';

function Products() {
  const [itemList, setItemList] = useState([]);
  const [catList, setCatList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [productsSectionId] = useState(() => generateId('products-section'));
  const [filtersId] = useState(() => generateId('product-filters'));
  const [pageInfo, setPageInfo] = useState({});
  
  // Filters
  const [searchText, setSearchText] = useState('');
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

  useEffect(() => {
    loadItems();
    loadCats();
  }, [pageNum, searchText, activeCat, priceMin, priceMax, sortField, sortDir]);

  const loadItems = async () => {
    setIsLoading(true);
    try {
      const params = {
        page: pageNum,
        limit: itemsPerPage,
        search: searchText || undefined,
        category: activeCat !== 'All' ? activeCat : undefined,
        minPrice: priceMin || undefined,
        maxPrice: priceMax || undefined,
        sortBy: sortField,
        sortOrder: sortDir
      };

      const response = await productAPI.getProducts(params);
      setItemList(response.data.products);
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

  const addItemToCart = async (productId) => {
    if (!isAuthenticated) {
      alert('Please login to add items to cart');
      return;
    }

    const result = await addToCart(productId, 1);
    if (result.success) {
      alert('Item added to cart!');
    } else {
      alert(result.error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPageNum(1);
    loadItems();
  };

  const applyFilters = () => {
    setPageNum(1);
    loadItems();
  };

  const handlePageChange = (page) => {
    setPageNum(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPagination = () => {
    if (!pageInfo.totalPages || pageInfo.totalPages <= 1) return null;

    const pages = [];
    const totalPages = pageInfo.totalPages;
    const current = pageInfo.currentPage;

    // Previous button
    pages.push(
      <button
        key="prev"
        onClick={() => handlePageChange(current - 1)}
        disabled={current === 1}
        className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-l-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Previous
      </button>
    );

    // Page numbers
    for (let i = Math.max(1, current - 2); i <= Math.min(totalPages, current + 2); i++) {
      pages.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          className={`px-3 py-2 text-sm font-medium ${
            i === current
              ? 'bg-gray-900 text-white'
              : 'text-gray-500 bg-white border border-gray-300 hover:bg-gray-50'
          }`}
        >
          {i}
        </button>
      );
    }

    // Next button
    pages.push(
      <button
        key="next"
        onClick={() => handlePageChange(current + 1)}
        disabled={current === totalPages}
        className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-r-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Next
      </button>
    );

    return (
      <div className="flex justify-center mt-8">
        <nav className="flex" aria-label="Pagination">
          {pages}
        </nav>
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="full-page bg-gray-50 py-8" role="main" aria-label="Loading products">
        <div className="main-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-48 mb-8"></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="bg-gray-300 h-64 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="full-page bg-gray-50 py-8" role="main" aria-label="Products page">
      <div className="main-container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Find Your Style</h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Shop by category and discover looks that suit your mood, fit any occasion, and elevate your daily routine.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3">
            {['Streetwear', 'Formal Wear', 'Casual Classics', 'Sports & Active', 'Accessories', 'T-Shirt', 'Bottom'].map((category, index) => (
              <button
                key={category}
                onClick={() => {
                  setActiveCat(category === 'Streetwear' ? 'All' : category);
                  applyFilters();
                }}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCat === category || (category === 'Streetwear' && activeCat === 'All')
                    ? 'bg-lime-500 text-white shadow-lg'
                    : 'bg-white text-gray-700 border border-gray-300 hover:border-gray-400'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <form onSubmit={handleSearch} className="space-y-4">
            {/* Search */}
            <div>
              <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
                Search Products
              </label>
              <div className="flex">
                <input
                  type="text"
                  id="search"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Search by name or description..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-gray-900 text-white rounded-r-md hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-900"
                >
                  Search
                </button>
              </div>
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  id="category"
                  value={activeCat}
                  onChange={(e) => {
                    setActiveCat(e.target.value);
                    applyFilters();
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
                >
                  <option value="All">All Categories</option>
                  {catList.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="minPrice" className="block text-sm font-medium text-gray-700 mb-2">
                  Min Price
                </label>
                <input
                  type="number"
                  id="minPrice"
                  value={priceMin}
                  onChange={(e) => setPriceMin(e.target.value)}
                  placeholder="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>

              <div>
                <label htmlFor="maxPrice" className="block text-sm font-medium text-gray-700 mb-2">
                  Max Price
                </label>
                <input
                  type="number"
                  id="maxPrice"
                  value={priceMax}
                  onChange={(e) => setPriceMax(e.target.value)}
                  placeholder="1000"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
                />
              </div>

              <div>
                <label htmlFor="sortBy" className="block text-sm font-medium text-gray-700 mb-2">
                  Sort By
                </label>
                <select
                  id="sortBy"
                  value={sortField}
                  onChange={(e) => {
                    setSortField(e.target.value);
                    applyFilters();
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
                >
                  <option value="created_at">Newest</option>
                  <option value="price">Price</option>
                  <option value="name">Name</option>
                </select>
              </div>
            </div>

            <div className="flex justify-between items-center">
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
                  loadItems();
                }}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900"
              >
                Clear Filters
              </button>
              
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Sort Order:</span>
                <button
                  type="button"
                  onClick={() => {
                    setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
                    applyFilters();
                  }}
                  className="px-3 py-1 text-sm bg-gray-100 rounded-md hover:bg-gray-200"
                >
                  {sortDir === 'asc' ? '↑ Ascending' : '↓ Descending'}
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Results */}
        <div className="mb-4">
          <p className="text-gray-600">
            Showing {itemList.length} of {pageInfo.totalItems} products
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {itemList.slice(0, 4).map((product, index) => (
            <div key={product.id} className="group relative bg-gray-100 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
              <Link to={`/products/${product.id}`} className="block">
                <div className="relative">
                  <img
                    src={product.image_url || 'https://via.placeholder.com/300x300?text=No+Image'}
                    alt={product.name}
                    className="w-full h-64 object-cover"
                  />
                  {/* Discount Badge */}
                  {index === 0 && (
                    <div className="absolute top-3 left-3 bg-gray-600 text-white px-2 py-1 rounded-md text-xs font-medium">
                      -20%
                    </div>
                  )}
                  {index === 1 && (
                    <div className="absolute top-3 left-3 bg-gray-600 text-white px-2 py-1 rounded-md text-xs font-medium">
                      -35%
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-gray-900">
                      ${product.price}
                    </span>
                      {(index === 0 || index === 1) && (
                        <span className="text-sm text-gray-500 line-through">
                          ${Math.round(product.price * 1.4)}
                        </span>
                      )}
                      </div>
                  </div>
                </div>
              </Link>
              
              {/* Add to Cart Button */}
              <div className="absolute bottom-4 right-4">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    if (product.stock > 0) {
                      addItemToCart(product.id);
                    }
                  }}
                  disabled={product.stock === 0}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 ${
                    index === 0
                      ? 'bg-lime-500 text-white hover:bg-lime-600'
                      : product.stock === 0
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                  aria-label={`Add ${product.name} to cart`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center mt-12 space-x-8">
          <button
            onClick={() => handlePageChange(pageNum - 1)}
            disabled={pageNum === 1}
            className="text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          
          <div className="flex items-center space-x-2">
            <div className="w-32 h-1 bg-gray-200 rounded-full">
              <div 
                className="h-1 bg-gray-600 rounded-full transition-all duration-300"
                style={{ width: `${(pageNum / (pageInfo.totalPages || 1)) * 100}%` }}
              ></div>
            </div>
          </div>
          
          <button
            onClick={() => handlePageChange(pageNum + 1)}
            disabled={pageNum === (pageInfo.totalPages || 1)}
            className="text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default Products;

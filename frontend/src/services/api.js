import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle common errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API endpoints
export const authAPI = {
  login: (email, password) => api.post('/api/auth/login', { email, password }),
  register: (name, email, password) => api.post('/api/auth/register', { name, email, password }),
};

export const userAPI = {
  getProfile: () => api.get('/api/user/profile'),
  updateProfile: (data) => api.put('/api/user/profile', data),
  changePassword: (currentPassword, newPassword) => 
    api.put('/api/user/password', { currentPassword, newPassword }),
  getStats: () => api.get('/api/user/stats'),
  getAllUsers: (params) => api.get('/api/user/admin/all', { params }),
};

export const productAPI = {
  getProducts: (params) => api.get('/api/products', { params }),
  getProduct: (id) => api.get(`/api/products/${id}`),
  getRecommendations: (productId, limit) => api.get(`/api/products/recommendations/${productId}`, { params: { limit } }),
  getCategories: () => api.get('/api/products/categories/list'),
  createProduct: (data) => api.post('/api/products', data),
  updateProduct: (id, data) => api.put(`/api/products/${id}`, data),
  deleteProduct: (id) => api.delete(`/api/products/${id}`),
};

export const cartAPI = {
  getCart: () => api.get('/api/cart'),
  addToCart: (variantId, quantity) => api.post('/api/cart/add', { variant_id: variantId, quantity }),
  updateCartItem: (variantId, quantity) => api.put(`/api/cart/${variantId}`, { quantity }),
  removeFromCart: (variantId) => api.delete(`/api/cart/${variantId}`),
  clearCart: () => api.delete('/api/cart'),
};

export const orderAPI = {
  getOrders: (params) => api.get('/api/orders', { params }),
  getOrder: (id) => api.get(`/api/orders/${id}`),
  createOrder: (data) => api.post('/api/orders', data),
  updateOrderStatus: (id, status) => api.put(`/api/orders/${id}/status`, { status }),
  getAllOrders: (params) => api.get('/api/orders/admin/all', { params }),
};

export const reviewAPI = {
  getProductReviews: (productId, params) => api.get(`/api/reviews/product/${productId}`, { params }),
  getUserReviews: (params) => api.get('/api/reviews/user', { params }),
  createReview: (data) => api.post('/api/reviews', data),
  updateReview: (id, data) => api.put(`/api/reviews/${id}`, data),
  deleteReview: (id) => api.delete(`/api/reviews/${id}`),
  getAllReviews: (params) => api.get('/api/reviews/admin/all', { params }),
  deleteReviewAdmin: (id) => api.delete(`/api/reviews/admin/${id}`),
};

export default api;

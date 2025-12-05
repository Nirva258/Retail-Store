import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import ToastContainer from './components/ToastContainer';
import './App.css';

// Lazy load non-critical components
const Footer = lazy(() => import('./components/Footer'));
const SessionTimeoutWarning = lazy(() => import('./components/SessionTimeoutWarning'));

// Eager load Home page (critical above-the-fold content)
import Home from './pages/Home';

// Lazy load other pages for code splitting
const Login = lazy(() => import('./pages/Login'));
const Signup = lazy(() => import('./pages/Signup'));
const Products = lazy(() => import('./pages/Products'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Cart = lazy(() => import('./pages/Cart'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Orders = lazy(() => import('./pages/Orders'));
const Profile = lazy(() => import('./pages/Profile'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));

// Loading component
const LoadingFallback = () => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    minHeight: '50vh' 
  }}>
    <div style={{ fontSize: '1.5rem', color: '#6B7280' }}>Loading...</div>
  </div>
);

function App() {
  const [showNonCritical, setShowNonCritical] = useState(false);

  // Defer non-critical components after initial render to reduce critical path
  useEffect(() => {
    // Use requestIdleCallback if available, otherwise setTimeout
    let id;
    if ('requestIdleCallback' in window) {
      id = requestIdleCallback(() => setShowNonCritical(true), { timeout: 200 });
      return () => cancelIdleCallback(id);
    } else {
      const timer = setTimeout(() => setShowNonCritical(true), 200);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="app">
            {showNonCritical && (
              <Suspense fallback={null}>
                <SessionTimeoutWarning />
              </Suspense>
            )}
            <Navbar />
            <main className="main-content">
              <Suspense fallback={<LoadingFallback />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/products/:id" element={<ProductDetail />} />
                  <Route 
                    path="/cart" 
                    element={
                      <ProtectedRoute>
                        <Cart />
                      </ProtectedRoute>
                    } 
                  />
                  <Route 
                    path="/checkout" 
                    element={
                      <ProtectedRoute>
                        <Checkout />
                      </ProtectedRoute>
                    } 
                  />
                  <Route 
                    path="/orders" 
                    element={
                      <ProtectedRoute>
                        <Orders />
                      </ProtectedRoute>
                    } 
                  />
                  <Route 
                    path="/profile" 
                    element={
                      <ProtectedRoute>
                        <Profile />
                      </ProtectedRoute>
                    } 
                  />
                  <Route 
                    path="/admin" 
                    element={
                      <ProtectedRoute adminOnly>
                        <AdminDashboard />
                      </ProtectedRoute>
                    } 
                  />
                  <Route 
                    path="/store-manager" 
                    element={
                      <ProtectedRoute adminOnly>
                        <AdminDashboard />
                      </ProtectedRoute>
                    } 
                  />
                </Routes>
              </Suspense>
            </main>
            {showNonCritical && (
              <Suspense fallback={null}>
                <Footer />
              </Suspense>
            )}
            <ToastContainer />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
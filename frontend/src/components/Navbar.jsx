import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { generateId, announceToScreenReader, handleKeyDown, ariaLabels } from '../utils/accessibility';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

// Navigation bar component
function Navbar() {
  const currentPath = useLocation();
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const { getCartItemCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [skipLinkId] = useState(() => generateId('jump-link'));
  const [navId] = useState(() => generateId('top-nav'));
  const [mobileMenuId] = useState(() => generateId('phone-menu'));

  const handleLogout = () => {
    logout();
    navigate('/');
    announceToScreenReader('You have been logged out');
  };

  // Close mobile menu on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
        announceToScreenReader('Navigation menu closed');
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* Skip to content link */}
      <a 
        href="#main-content" 
        className="jump-to-content"
        id={skipLinkId}
        style={{
          position: 'absolute',
          top: '-40px',
          left: '6px',
          background: '#000',
          color: '#fff',
          padding: '8px',
          textDecoration: 'none',
          zIndex: 1000,
          borderRadius: '4px'
        }}
        onFocus={(e) => e.target.style.top = '6px'}
        onBlur={(e) => e.target.style.top = '-40px'}
      >
        Skip to main content
      </a>

      <nav 
        id={navId}
        className="bg-white shadow-lg border-b border-gray-200" 
        role="navigation"
        aria-label="Main navigation"
        style={{
          backgroundColor: 'white',
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
          borderBottom: '1px solid #e5e7eb',
          padding: '1rem 0'
        }}
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{
        maxWidth: '80rem',
        margin: '0 auto',
        padding: '0 1rem'
      }}>
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0">
                   <Link to="/" className="text-2xl font-bold text-amber-700 hover:text-amber-800 transition-colors duration-200" style={{
                     fontSize: '1.5rem',
                     fontWeight: '700',
                     color: '#b45309',
                     textDecoration: 'none',
                     transition: 'color 0.2s',
                     fontFamily: 'Georgia, serif',
                     letterSpacing: '0.1em',
                     textTransform: 'uppercase'
                   }}>
                     IRVA
                   </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8" style={{
              marginLeft: '2.5rem',
              display: 'flex',
              alignItems: 'baseline',
              gap: '2rem'
            }}>
              <Link
                to="/"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  currentPath.pathname === '/' 
                    ? 'text-amber-700 bg-amber-50' 
                    : 'text-gray-700 hover:text-amber-700 hover:bg-amber-50'
                }`}
                style={{
                  padding: '0.5rem 0.75rem',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                  color: currentPath.pathname === '/' ? '#b45309' : '#374151',
                  backgroundColor: currentPath.pathname === '/' ? '#fef3c7' : 'transparent'
                }}
              >
                Home
              </Link>
              <Link
                to="/products"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  currentPath.pathname === '/products' 
                    ? 'text-amber-700 bg-amber-50' 
                    : 'text-gray-700 hover:text-amber-700 hover:bg-amber-50'
                }`}
                style={{
                  padding: '0.5rem 0.75rem',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                  color: currentPath.pathname === '/products' ? '#b45309' : '#374151',
                  backgroundColor: currentPath.pathname === '/products' ? '#fef3c7' : 'transparent'
                }}
              >
                Shop
              </Link>
              {/* Conditional rendering based on authentication */}
              {!isAuthenticated ? (
                <>
                  <Link
                    to="/login"
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                      currentPath.pathname === '/login' 
                        ? 'text-amber-700 bg-amber-50' 
                        : 'text-gray-700 hover:text-amber-700 hover:bg-amber-50'
                    }`}
                    style={{
                      padding: '0.5rem 0.75rem',
                      borderRadius: '0.375rem',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      textDecoration: 'none',
                      transition: 'color 0.2s',
                      color: currentPath.pathname === '/login' ? '#b45309' : '#374151',
                      backgroundColor: currentPath.pathname === '/login' ? '#fef3c7' : 'transparent'
                    }}
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                      currentPath.pathname === '/signup' 
                        ? 'text-amber-700 bg-amber-50' 
                        : 'text-gray-700 hover:text-amber-700 hover:bg-amber-50'
                    }`}
                    style={{
                      padding: '0.5rem 0.75rem',
                      borderRadius: '0.375rem',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      textDecoration: 'none',
                      transition: 'color 0.2s',
                      color: currentPath.pathname === '/signup' ? '#b45309' : '#374151',
                      backgroundColor: currentPath.pathname === '/signup' ? '#fef3c7' : 'transparent'
                    }}
                  >
                    Sign Up
                  </Link>
                </>
              ) : (
                <>
                  <span className="px-3 py-2 text-sm font-medium text-gray-700" style={{
                    padding: '0.5rem 0.75rem',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    color: '#374151'
                  }}>
                    Welcome, {user?.name}
                  </span>
                  <Link
                    to="/orders"
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                      currentPath.pathname === '/orders' 
                        ? 'text-amber-700 bg-amber-50' 
                        : 'text-gray-700 hover:text-amber-700 hover:bg-amber-50'
                    }`}
                    style={{
                      padding: '0.5rem 0.75rem',
                      borderRadius: '0.375rem',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      textDecoration: 'none',
                      transition: 'color 0.2s',
                      color: currentPath.pathname === '/orders' ? '#b45309' : '#374151',
                      backgroundColor: currentPath.pathname === '/orders' ? '#fef3c7' : 'transparent'
                    }}
                  >
                    Orders
                  </Link>
                  {/* Admin-only Store Manager link */}
                  {user?.role === 'admin' && (
                    <Link
                      to="/store-manager"
                      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                        currentPath.pathname === '/store-manager' 
                          ? 'text-amber-700 bg-amber-50' 
                          : 'text-gray-700 hover:text-amber-700 hover:bg-amber-50'
                      }`}
                      style={{
                        padding: '0.5rem 0.75rem',
                        borderRadius: '0.375rem',
                        fontSize: '0.875rem',
                        fontWeight: '500',
                        textDecoration: 'none',
                        transition: 'color 0.2s',
                        color: currentPath.pathname === '/store-manager' ? '#b45309' : '#374151',
                        backgroundColor: currentPath.pathname === '/store-manager' ? '#fef3c7' : 'transparent'
                      }}
                    >
                      Store Manager
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="px-3 py-2 rounded-md text-sm font-medium text-white bg-amber-600 hover:bg-amber-700 transition-colors duration-200"
                    style={{
                      padding: '0.5rem 0.75rem',
                      borderRadius: '0.375rem',
                      fontSize: '0.875rem',
                      fontWeight: '500',
                      backgroundColor: '#d97706',
                      color: 'white',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'background-color 0.2s'
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = '#b45309'}
                    onMouseOut={(e) => e.target.style.backgroundColor = '#d97706'}
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Cart + Profile Icons - Right */}
          <div className="flex items-center space-x-4">
            {/* Cart Icon */}
            <Link
              to="/cart"
              className="relative p-2 text-gray-700 hover:text-amber-700 transition-colors duration-200"
              style={{
                color: '#374151',
                textDecoration: 'none',
                transition: 'color 0.2s',
                padding: '0.5rem'
              }}
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{height: '1.5rem', width: '1.5rem'}}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
              </svg>
              {/* Cart Badge */}
              {getCartItemCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center" style={{
                  backgroundColor: '#f59e0b',
                  color: 'white',
                  fontSize: '0.75rem',
                  borderRadius: '50%',
                  height: '1.25rem',
                  width: '1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {getCartItemCount()}
                </span>
              )}
            </Link>

            {/* Profile Icon */}
            <Link
              to="/profile"
              className="p-2 text-gray-700 hover:text-amber-700 transition-colors duration-200"
              style={{
                color: '#374151',
                textDecoration: 'none',
                transition: 'color 0.2s',
                padding: '0.5rem'
              }}
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{height: '1.5rem', width: '1.5rem'}}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </Link>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                type="button"
                className="text-gray-700 hover:text-amber-700 focus:outline-none focus:text-amber-700"
                aria-label={isMobileMenuOpen ? ariaLabels.closeMenu : ariaLabels.openMenu}
                aria-expanded={isMobileMenuOpen}
                aria-controls={mobileMenuId}
                style={{
                  color: '#374151',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '0.5rem'
                }}
                onClick={() => {
                  setIsMobileMenuOpen(!isMobileMenuOpen);
                  announceToScreenReader(isMobileMenuOpen ? 'Navigation menu closed' : 'Navigation menu opened');
                }}
                onKeyDown={(e) => handleKeyDown(e, 
                  () => {
                    setIsMobileMenuOpen(!isMobileMenuOpen);
                    announceToScreenReader(isMobileMenuOpen ? 'Navigation menu closed' : 'Navigation menu opened');
                  }
                )}
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{height: '1.5rem', width: '1.5rem'}}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
    </>
  );
}

export default Navbar;
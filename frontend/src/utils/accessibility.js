// Accessibility utilities for the retail store application

// Generate unique IDs for ARIA attributes
export const generateId = (prefix = 'item') => {
  return `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
};

// ARIA live region for screen readers
export const announceToScreenReader = (message, priority = 'polite') => {
  const announcement = document.createElement('div');
  announcement.setAttribute('aria-live', priority);
  announcement.setAttribute('aria-atomic', 'true');
  announcement.className = 'screen-reader-only';
  announcement.textContent = message;
  
  document.body.appendChild(announcement);
  
  // Remove after announcement
  setTimeout(() => {
    document.body.removeChild(announcement);
  }, 1000);
};

// Focus management utilities
export const trapFocus = (element) => {
  const focusableElements = element.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  
  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];
  
  const handleTabKey = (e) => {
    if (e.key === 'Tab') {
      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    }
  };
  
  element.addEventListener('keydown', handleTabKey);
  
  // Return cleanup function
  return () => {
    element.removeEventListener('keydown', handleTabKey);
  };
};

// Skip to content link
export const createSkipLink = () => {
  const skipLink = document.createElement('a');
  skipLink.href = '#main-content';
  skipLink.textContent = 'Skip to main content';
  skipLink.className = 'jump-to-content';
  skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 6px;
    background: #000;
    color: #fff;
    padding: 8px;
    text-decoration: none;
    z-index: 1000;
    border-radius: 4px;
  `;
  
  skipLink.addEventListener('focus', () => {
    skipLink.style.top = '6px';
  });
  
  skipLink.addEventListener('blur', () => {
    skipLink.style.top = '-40px';
  });
  
  return skipLink;
};

// High contrast mode detection
export const isHighContrastMode = () => {
  if (window.matchMedia) {
    return window.matchMedia('(prefers-contrast: high)').matches;
  }
  return false;
};

// Reduced motion detection
export const prefersReducedMotion = () => {
  if (window.matchMedia) {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  return false;
};

// Color contrast checker
export const getContrastRatio = (color1, color2) => {
  const getLuminance = (color) => {
    const rgb = color.match(/\d+/g);
    if (!rgb) return 0;
    
    const [r, g, b] = rgb.map(c => {
      c = parseInt(c) / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  
  const lum1 = getLuminance(color1);
  const lum2 = getLuminance(color2);
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);
  
  return (brightest + 0.05) / (darkest + 0.05);
};

// Keyboard navigation helpers
export const handleKeyDown = (event, onEnter, onEscape, onArrowUp, onArrowDown) => {
  switch (event.key) {
    case 'Enter':
    case ' ':
      if (onEnter) {
        event.preventDefault();
        onEnter();
      }
      break;
    case 'Escape':
      if (onEscape) {
        event.preventDefault();
        onEscape();
      }
      break;
    case 'ArrowUp':
      if (onArrowUp) {
        event.preventDefault();
        onArrowUp();
      }
      break;
    case 'ArrowDown':
      if (onArrowDown) {
        event.preventDefault();
        onArrowDown();
      }
      break;
  }
};

// Screen reader only text
export const srOnly = {
  className: 'screen-reader-only',
  style: {
    position: 'absolute',
    width: '1px',
    height: '1px',
    padding: '0',
    margin: '-1px',
    overflow: 'hidden',
    clip: 'rect(0, 0, 0, 0)',
    whiteSpace: 'nowrap',
    border: '0'
  }
};

// ARIA labels for common actions
export const ariaLabels = {
  addToCart: 'Add item to shopping cart',
  removeFromCart: 'Remove item from shopping cart',
  increaseQuantity: 'Increase quantity',
  decreaseQuantity: 'Decrease quantity',
  searchProducts: 'Search for products',
  filterProducts: 'Filter products by category',
  sortProducts: 'Sort products',
  viewProduct: 'View product details',
  closeModal: 'Close modal',
  openMenu: 'Open navigation menu',
  closeMenu: 'Close navigation menu',
  nextPage: 'Go to next page',
  previousPage: 'Go to previous page',
  submitForm: 'Submit form',
  cancelAction: 'Cancel action'
};

// Form validation with accessibility
export const validateFormAccessibly = (formData, validationRules) => {
  const errors = {};
  const ariaDescribedBy = [];
  
  Object.keys(validationRules).forEach(field => {
    const rule = validationRules[field];
    const value = formData[field];
    
    if (rule.required && (!value || value.trim() === '')) {
      errors[field] = `${rule.label} is required`;
      ariaDescribedBy.push(`${field}-error`);
    } else if (rule.pattern && !rule.pattern.test(value)) { 
      errors[field] = rule.message || `${rule.label} format is invalid`;
      ariaDescribedBy.push(`${field}-error`);
    } else if (rule.minLength && value.length < rule.minLength) {
      errors[field] = `${rule.label} must be at least ${rule.minLength} characters`;
      ariaDescribedBy.push(`${field}-error`);
    } else if (rule.maxLength && value.length > rule.maxLength) {
      errors[field] = `${rule.label} must be no more than ${rule.maxLength} characters`;
      ariaDescribedBy.push(`${field}-error`);
    }
  });
  
  return {
    errors,
    ariaDescribedBy: ariaDescribedBy.join(' ')
  };
};

// Loading states for screen readers
export const loadingStates = {
  loading: 'Loading content, please wait',
  loaded: 'Content loaded successfully',
  error: 'Error loading content',
  saving: 'Saving changes, please wait',
  saved: 'Changes saved successfully'
};

// Announce page changes for single-page applications
export const announcePageChange = (pageTitle) => {
  announceToScreenReader(`Navigated to ${pageTitle} page`);
  document.title = `${pageTitle} - IRVA Retail Store`;
};

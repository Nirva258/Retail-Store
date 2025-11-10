// Frontend security utilities

// Sanitize user input to prevent XSS
export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  
  // Remove potentially dangerous characters
  return input
    .replace(/[<>]/g, '') // Remove < and >
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers
    .trim();
};

// Validate email format
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validate password strength
export const validatePassword = (password) => {
  const minLength = 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  
  return {
    isValid: password.length >= minLength && hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar,
    errors: {
      length: password.length < minLength ? `Password must be at least ${minLength} characters` : null,
      uppercase: !hasUpperCase ? 'Password must contain at least one uppercase letter' : null,
      lowercase: !hasLowerCase ? 'Password must contain at least one lowercase letter' : null,
      numbers: !hasNumbers ? 'Password must contain at least one number' : null,
      special: !hasSpecialChar ? 'Password must contain at least one special character' : null
    }
  };
};

// Validate name (letters and spaces only)
export const validateName = (name) => {
  const nameRegex = /^[a-zA-Z\s]+$/;
  return {
    isValid: name.length >= 2 && name.length <= 50 && nameRegex.test(name),
    errors: {
      length: name.length < 2 || name.length > 50 ? 'Name must be between 2 and 50 characters' : null,
      format: !nameRegex.test(name) ? 'Name can only contain letters and spaces' : null
    }
  };
};

// Sanitize HTML content
export const sanitizeHTML = (html) => {
  // Simple HTML sanitization - remove script tags and dangerous attributes
  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
    .replace(/on\w+="[^"]*"/gi, '')
    .replace(/javascript:/gi, '');
};

// Generate CSRF token (for frontend)
export const generateCSRFToken = () => {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
};

// Validate product input
export const validateProductInput = (product) => {
  const errors = {};
  
  if (!product.name || product.name.trim().length < 2 || product.name.trim().length > 100) {
    errors.name = 'Product name must be between 2 and 100 characters';
  }
  
  if (!product.description || product.description.trim().length < 10 || product.description.trim().length > 1000) {
    errors.description = 'Description must be between 10 and 1000 characters';
  }
  
  if (!product.price || isNaN(product.price) || product.price <= 0 || product.price > 999999.99) {
    errors.price = 'Price must be between $0.01 and $999,999.99';
  }
  
  if (!product.stock || isNaN(product.stock) || product.stock < 0 || product.stock > 10000) {
    errors.stock = 'Stock must be between 0 and 10,000';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// Validate review input
export const validateReviewInput = (review) => {
  const errors = {};
  
  if (!review.rating || isNaN(review.rating) || review.rating < 1 || review.rating > 5) {
    errors.rating = 'Rating must be between 1 and 5';
  }
  
  if (review.comment && review.comment.trim().length > 500) {
    errors.comment = 'Comment must be less than 500 characters';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// Escape HTML entities
export const escapeHTML = (str) => {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
};

// Check for SQL injection patterns (client-side basic check)
export const checkSQLInjection = (input) => {
  if (typeof input !== 'string') return false;
  
  const dangerousPatterns = [
    /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER|EXEC|UNION|SCRIPT)\b)/gi,
    /(\b(OR|AND)\s+\d+\s*=\s*\d+)/gi,
    /(\b(OR|AND)\s+'.*'\s*=\s*'.*')/gi,
    /(\b(OR|AND)\s+".*"\s*=\s*".*")/gi
  ];
  
  return dangerousPatterns.some(pattern => pattern.test(input));
};







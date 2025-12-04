const { body, validationResult } = require('express-validator');

// Lazy load DOMPurify to avoid ESM compatibility issues
let DOMPurify = null;
const getDOMPurify = () => {
  if (!DOMPurify) {
    try {
      const createDOMPurify = require('dompurify');
      const { JSDOM } = require('jsdom');
      const window = new JSDOM('').window;
      DOMPurify = createDOMPurify(window);
    } catch (error) {
      console.warn('DOMPurify initialization failed, using basic sanitization:', error.message);
      return null;
    }
  }
  return DOMPurify;
};

// Input sanitization middleware
const sanitizeInput = (req, res, next) => {
  // Sanitize string inputs
  const sanitizeString = (str) => {
    if (typeof str !== 'string') return str;
    const purify = getDOMPurify();
    if (purify) {
      return purify.sanitize(str, { 
        ALLOWED_TAGS: [],
        ALLOWED_ATTR: []
      });
    }
    // Fallback: basic HTML tag removal if DOMPurify fails
    return str.replace(/<[^>]*>/g, '').trim();
  };

  // Sanitize request body
  if (req.body) {
    for (const key in req.body) {
      if (typeof req.body[key] === 'string') {
        req.body[key] = sanitizeString(req.body[key]);
      }
    }
  }

  // Sanitize query parameters
  if (req.query) {
    for (const key in req.query) {
      if (typeof req.query[key] === 'string') {
        req.query[key] = sanitizeString(req.query[key]);
      }
    }
  }

  next();
};

// Blocked email domains for registration
const BLOCKED_EMAIL_DOMAINS = [
  'example.com',
  'example.org',
  'example.net',
  'test.com',
  'test.org',
  'test.net',
  'localhost',
  'invalid.com'
];

// Validation rules for user registration
const validateRegistration = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters')
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage('Name can only contain letters and spaces'),
  
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address')
    .custom((value) => {
      const domain = value.split('@')[1]?.toLowerCase();
      if (BLOCKED_EMAIL_DOMAINS.includes(domain)) {
        throw new Error('Email addresses from test/example domains are not allowed. Please use a real email address.');
      }
      return true;
    }),
  
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
    .withMessage('Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'),
  
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        details: errors.array()
      });
    }
    next();
  }
];

// Validation rules for user login
const validateLogin = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  
  body('password')
    .notEmpty()
    .withMessage('Password is required'),
  
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        details: errors.array()
      });
    }
    next();
  }
];

// Validation rules for product creation
const validateProduct = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Product name must be between 2 and 100 characters'),
  
  body('description')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Description must be between 10 and 1000 characters'),
  
  body('price')
    .isFloat({ min: 0.01, max: 999999.99 })
    .withMessage('Price must be between $0.01 and $999,999.99'),
  
  body('stock')
    .isInt({ min: 0, max: 10000 })
    .withMessage('Stock must be between 0 and 10,000'),
  
  body('category')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Category must be between 2 and 50 characters'),
  
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        details: errors.array()
      });
    }
    next();
  }
];

// Validation rules for reviews
const validateReview = [
  body('rating')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5'),
  
  body('comment')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Comment must be less than 500 characters'),
  
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        details: errors.array()
      });
    }
    next();
  }
];

// CSRF protection middleware (simplified for development)
const csrfProtection = (req, res, next) => {
  // Skip CSRF for API routes in development
  if (process.env.NODE_ENV === 'development' || req.path.startsWith('/api/')) {
    return next();
  }
  
  // Generate CSRF token for GET requests
  if (req.method === 'GET') {
    const csrfToken = require('crypto').randomBytes(32).toString('hex');
    req.csrfToken = csrfToken;
    res.locals.csrfToken = csrfToken;
  }
  
  // Verify CSRF token for POST/PUT/DELETE requests
  if (['POST', 'PUT', 'DELETE'].includes(req.method)) {
    const token = req.headers['x-csrf-token'] || req.body._csrf;
    if (!token) {
      return res.status(403).json({ error: 'CSRF token missing' });
    }
    // In production, you'd verify against stored token
    // For now, we'll just check if token exists
  }
  
  next();
};

// SQL injection prevention (additional layer)
const sqlInjectionProtection = (req, res, next) => {
  const dangerousPatterns = [
    /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER|EXEC|UNION|SCRIPT)\b)/gi,
    /(\b(OR|AND)\s+\d+\s*=\s*\d+)/gi,
    /(\b(OR|AND)\s+'.*'\s*=\s*'.*')/gi,
    /(\b(OR|AND)\s+".*"\s*=\s*".*")/gi,
    /(\b(OR|AND)\s+[a-zA-Z_][a-zA-Z0-9_]*\s*=\s*[a-zA-Z_][a-zA-Z0-9_]*)/gi
  ];

  const checkInput = (input) => {
    if (typeof input === 'string') {
      for (const pattern of dangerousPatterns) {
        if (pattern.test(input)) {
          return false;
        }
      }
    }
    return true;
  };

  // Check request body
  if (req.body) {
    for (const key in req.body) {
      if (!checkInput(req.body[key])) {
        return res.status(400).json({ 
          error: 'Invalid input detected',
          message: 'Potentially malicious input blocked'
        });
      }
    }
  }

  // Check query parameters
  if (req.query) {
    for (const key in req.query) {
      if (!checkInput(req.query[key])) {
        return res.status(400).json({ 
          error: 'Invalid input detected',
          message: 'Potentially malicious input blocked'
        });
      }
    }
  }

  next();
};

// Rate limiting per endpoint
const createEndpointRateLimit = (windowMs, maxRequests) => {
  const rateLimit = require('express-rate-limit');
  return rateLimit({
    windowMs,
    max: maxRequests,
    message: 'Too many requests from this IP, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
  });
};

// Specific rate limits for sensitive endpoints
const authRateLimit = createEndpointRateLimit(
  15 * 60 * 1000, 
  process.env.NODE_ENV === 'production' ? 50 : 100 // 50 attempts in production, 100 in development
);
const cartRateLimit = createEndpointRateLimit(1 * 60 * 1000, 20); // 20 requests per minute
const reviewRateLimit = createEndpointRateLimit(60 * 1000, 3); // 3 reviews per minute

module.exports = {
  sanitizeInput,
  validateRegistration,
  validateLogin,
  validateProduct,
  validateReview,
  csrfProtection,
  sqlInjectionProtection,
  authRateLimit,
  cartRateLimit,
  reviewRateLimit
};




# Security & Encryption Documentation

## Overview
This document outlines the security measures and encryption implementations used in the Retail Store application.

## Encryption & Hashing

### 1. Password Hashing
**Location**: `retail-store-backend/src/routes/authRoutes.js`

**Implementation**:
- **Algorithm**: bcrypt with salt rounds
- **Salt Rounds**: 10 (configurable via environment)
- **Purpose**: Securely store user passwords without storing plain text

**How it works**:
```javascript
// Password hashing during registration
const hashedPassword = await bcrypt.hash(password, 10);

// Password verification during login
const isValid = await bcrypt.compare(password, user.password_hash);
```

**Security Features**:
- One-way hashing (passwords cannot be decrypted)
- Salt automatically generated for each password
- Resistant to rainbow table attacks
- Slow by design to prevent brute force attacks

### 2. JWT (JSON Web Tokens) Encryption
**Location**: `retail-store-backend/src/routes/authRoutes.js`

**Implementation**:
- **Algorithm**: HS256 (HMAC SHA-256)
- **Secret**: Stored in environment variable `JWT_SECRET`
- **Expiration**: 24 hours (configurable)

**How it works**:
```javascript
// Token generation
const token = jwt.sign(
  { userId: user.id, email: user.email },
  process.env.JWT_SECRET,
  { expiresIn: '24h' }
);

// Token verification
const decoded = jwt.verify(token, process.env.JWT_SECRET);
```

**Security Features**:
- Signed tokens prevent tampering
- Expiration limits token lifetime
- Secret key stored securely in environment variables
- Tokens include user ID and email for authentication

### 3. HTTPS/TLS Encryption
**Location**: Production deployment (Railway)

**Implementation**:
- All API requests use HTTPS
- TLS 1.2+ encryption for data in transit
- SSL certificates automatically managed by Railway

**Security Features**:
- Encrypts all data between client and server
- Prevents man-in-the-middle attacks
- Protects sensitive information during transmission

## Data Protection

### 1. Input Sanitization
**Location**: `retail-store-backend/src/middleware/security.js`

**Implementation**:
- DOMPurify for HTML sanitization
- Removes potentially malicious scripts
- Validates and cleans user inputs

### 2. SQL Injection Prevention
**Location**: `retail-store-backend/src/middleware/security.js`

**Implementation**:
- Prisma ORM uses parameterized queries
- Pattern matching to detect SQL injection attempts
- Input validation before database operations

### 3. XSS (Cross-Site Scripting) Protection
**Location**: 
- Backend: `retail-store-backend/src/middleware/security.js`
- Frontend: React automatically escapes content

**Implementation**:
- Helmet.js security headers
- Content Security Policy (CSP)
- Input sanitization

## Authentication & Authorization

### 1. Token-Based Authentication
- JWT tokens stored in localStorage (frontend)
- Tokens sent in Authorization header
- Automatic token refresh on expiration

### 2. Role-Based Access Control (RBAC)
- Admin middleware for protected routes
- User roles stored in database
- Route-level authorization checks

## Security Headers

**Location**: `retail-store-backend/src/server.js`

**Implementation**: Helmet.js
- Content Security Policy
- X-Frame-Options
- X-Content-Type-Options
- Strict-Transport-Security (HSTS)

## Rate Limiting

**Location**: `retail-store-backend/src/server.js`

**Implementation**:
- Express Rate Limit middleware
- Prevents brute force attacks
- Configurable limits per endpoint
- OPTIONS requests excluded from rate limiting

## CORS (Cross-Origin Resource Sharing)

**Location**: `retail-store-backend/src/server.js`

**Implementation**:
- Whitelist of allowed origins
- Credentials support for authenticated requests
- Preflight request handling

## Environment Variables

All sensitive data stored in environment variables:
- `JWT_SECRET`: Secret key for JWT signing
- `DATABASE_URL`: Database connection string
- `CORS_ORIGIN`: Allowed frontend origins

**Never commit**:
- `.env` files
- API keys
- Database credentials
- JWT secrets

## Best Practices

1. **Password Requirements**:
   - Minimum 8 characters
   - Must include uppercase, lowercase, number, and special character
   - Validated on both frontend and backend

2. **Token Management**:
   - Tokens expire after 24 hours
   - Users must re-authenticate after expiration
   - Tokens invalidated on logout

3. **Error Handling**:
   - Generic error messages to prevent information leakage
   - Detailed errors only in development mode
   - Logging for security monitoring

4. **Data Validation**:
   - Input validation on both client and server
   - Type checking and sanitization
   - Business rule validation

## Security Checklist

- ✅ Password hashing with bcrypt
- ✅ JWT token authentication
- ✅ HTTPS/TLS encryption
- ✅ Input sanitization
- ✅ SQL injection prevention
- ✅ XSS protection
- ✅ CORS configuration
- ✅ Rate limiting
- ✅ Security headers
- ✅ Environment variable management
- ✅ Role-based access control

## Future Enhancements

1. Two-Factor Authentication (2FA)
2. OAuth integration (Google, Facebook)
3. Password reset token encryption
4. Session management improvements
5. Security audit logging
6. Regular security updates and patches


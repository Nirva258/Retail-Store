# Testing Guide

This guide covers testing strategies and procedures for the Retail Clothing Store Platform.

## 🧪 Testing Overview

The application includes comprehensive testing at multiple levels:
- **Unit Tests**: Individual component and function testing
- **Integration Tests**: API endpoint and database testing
- **End-to-End Tests**: Complete user workflow testing
- **Security Tests**: Vulnerability and security testing
- **Accessibility Tests**: WCAG compliance testing

## 🛠 Testing Tools

### Frontend Testing
- **Jest**: JavaScript testing framework
- **React Testing Library**: Component testing utilities
- **MSW**: API mocking for isolated testing

### Backend Testing
- **Jest**: JavaScript testing framework
- **Supertest**: HTTP assertion library
- **Prisma Test Environment**: Database testing

### Security Testing
- **OWASP ZAP**: Security vulnerability scanning
- **Lighthouse**: Performance and accessibility testing

## 📋 Test Categories

### 1. Unit Tests

#### Frontend Unit Tests

**Component Testing**
```bash
cd frontend
npm test -- --coverage
```

**Test Files Structure**
```
src/
├── components/
│   ├── __tests__/
│   │   ├── Navbar.test.jsx
│   │   ├── ProductCard.test.jsx
│   │   └── Cart.test.jsx
├── contexts/
│   ├── __tests__/
│   │   ├── AuthContext.test.jsx
│   │   └── CartContext.test.jsx
└── services/
    ├── __tests__/
    │   └── api.test.js
```

**Example Component Test**
```javascript
// src/components/__tests__/ProductCard.test.jsx
import { render, screen, fireEvent } from '@testing-library/react';
import { ProductCard } from '../ProductCard';
import { CartProvider } from '../../contexts/CartContext';

describe('ProductCard', () => {
  it('renders product information correctly', () => {
    const product = {
      id: 1,
      name: 'Test Product',
      price: 29.99,
      image_url: 'test-image.jpg'
    };

    render(
      <CartProvider>
        <ProductCard product={product} />
      </CartProvider>
    );

    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('$29.99')).toBeInTheDocument();
  });

  it('calls addToCart when add to cart button is clicked', () => {
    const product = { id: 1, name: 'Test Product', price: 29.99 };
    const mockAddToCart = jest.fn();

    render(
      <CartProvider value={{ addToCart: mockAddToCart }}>
        <ProductCard product={product} />
      </CartProvider>
    );

    fireEvent.click(screen.getByText('Add to Cart'));
    expect(mockAddToCart).toHaveBeenCalledWith(1, 1);
  });
});
```

#### Backend Unit Tests

**API Route Testing**
```bash
cd retail-store-backend
npm test
```

**Test Files Structure**
```
src/
├── routes/
│   ├── __tests__/
│   │   ├── authRoutes.test.js
│   │   ├── productRoutes.test.js
│   │   └── cartRoutes.test.js
├── middleware/
│   ├── __tests__/
│   │   └── auth.test.js
└── utils/
    ├── __tests__/
    │   └── validation.test.js
```

**Example API Test**
```javascript
// src/routes/__tests__/productRoutes.test.js
const request = require('supertest');
const app = require('../../server');

describe('Product Routes', () => {
  it('GET /api/products should return products', async () => {
    const response = await request(app)
      .get('/api/products')
      .expect(200);

    expect(response.body).toHaveProperty('products');
    expect(response.body).toHaveProperty('pagination');
  });

  it('POST /api/products should create product (admin only)', async () => {
    const token = 'valid-admin-token';
    const productData = {
      name: 'Test Product',
      price: 29.99,
      stock: 10,
      category: 'Tops'
    };

    const response = await request(app)
      .post('/api/products')
      .set('Authorization', `Bearer ${token}`)
      .send(productData)
      .expect(201);

    expect(response.body).toHaveProperty('id');
    expect(response.body.name).toBe('Test Product');
  });
});
```

### 2. Integration Tests

#### Database Integration Tests

**Prisma Integration Testing**
```javascript
// src/__tests__/database.test.js
const { PrismaClient } = require('@prisma/client');

describe('Database Integration', () => {
  let prisma;

  beforeAll(async () => {
    prisma = new PrismaClient();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  it('should create and retrieve user', async () => {
    const user = await prisma.user.create({
      data: {
        name: 'Test User',
        email: 'test@example.com',
        password_hash: 'hashed-password',
        role: 'customer'
      }
    });

    expect(user.name).toBe('Test User');
    expect(user.email).toBe('test@example.com');

    // Cleanup
    await prisma.user.delete({ where: { id: user.id } });
  });
});
```

#### API Integration Tests

**Complete Workflow Testing**
```javascript
// src/__tests__/workflow.test.js
describe('Complete User Workflow', () => {
  it('should complete full shopping process', async () => {
    // 1. Register user
    const registerResponse = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123'
      });

    expect(registerResponse.status).toBe(201);

    // 2. Login user
    const loginResponse = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'test@example.com',
        password: 'password123'
      });

    const token = loginResponse.body.token;

    // 3. Add item to cart
    const cartResponse = await request(app)
      .post('/api/cart/add')
      .set('Authorization', `Bearer ${token}`)
      .send({
        product_id: 1,
        quantity: 2
      });

    expect(cartResponse.status).toBe(201);

    // 4. Create order
    const orderResponse = await request(app)
      .post('/api/orders')
      .set('Authorization', `Bearer ${token}`)
      .send({
        payment_method: 'credit_card'
      });

    expect(orderResponse.status).toBe(201);
  });
});
```

### 3. End-to-End Tests

#### User Journey Testing

**Critical User Paths**
1. **User Registration and Login**
2. **Product Browsing and Search**
3. **Shopping Cart Management**
4. **Checkout Process**
5. **Order History**
6. **Product Reviews**

**E2E Test Example**
```javascript
// e2e/user-journey.test.js
describe('User Journey', () => {
  it('should complete full shopping experience', async () => {
    // Navigate to homepage
    await page.goto('http://localhost:3000');
    
    // Register new user
    await page.click('text=Sign Up');
    await page.fill('[name="name"]', 'Test User');
    await page.fill('[name="email"]', 'test@example.com');
    await page.fill('[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    
    // Browse products
    await page.click('text=Products');
    await page.fill('[placeholder="Search products..."]', 'shirt');
    await page.click('button[type="submit"]');
    
    // Add product to cart
    await page.click('[data-testid="add-to-cart"]');
    
    // Go to cart
    await page.click('text=Cart');
    expect(await page.textContent('.cart-item')).toBeTruthy();
    
    // Proceed to checkout
    await page.click('text=Proceed to Checkout');
    
    // Complete checkout
    await page.selectOption('[name="payment_method"]', 'credit_card');
    await page.click('button[type="submit"]');
    
    // Verify order confirmation
    expect(await page.textContent('text=Order created successfully')).toBeTruthy();
  });
});
```

### 4. Security Testing

#### OWASP ZAP Security Testing

**Setup OWASP ZAP**
```bash
# Download OWASP ZAP
# Run security scan
zap-baseline.py -t http://localhost:3000
```

**Security Test Checklist**
- [ ] SQL Injection prevention
- [ ] XSS protection
- [ ] CSRF protection
- [ ] Authentication bypass
- [ ] Authorization flaws
- [ ] Input validation
- [ ] Error handling

#### Manual Security Testing

**Authentication Testing**
```javascript
// Test invalid credentials
it('should reject invalid login', async () => {
  const response = await request(app)
    .post('/api/auth/login')
    .send({
      email: 'invalid@example.com',
      password: 'wrongpassword'
    });

  expect(response.status).toBe(400);
});

// Test protected routes without token
it('should require authentication for protected routes', async () => {
  const response = await request(app)
    .get('/api/cart');

  expect(response.status).toBe(401);
});
```

### 5. Accessibility Testing

#### Lighthouse Accessibility Testing

**Run Lighthouse Audit**
```bash
# Install Lighthouse CLI
npm install -g lighthouse

# Run accessibility audit
lighthouse http://localhost:3000 --only-categories=accessibility --output=html --output-path=./accessibility-report.html
```

#### Manual Accessibility Testing

**Keyboard Navigation Testing**
1. Tab through all interactive elements
2. Verify focus indicators are visible
3. Test form submission with Enter key
4. Test modal and dropdown navigation

**Screen Reader Testing**
1. Test with NVDA (Windows) or VoiceOver (Mac)
2. Verify all content is announced
3. Check form labels and descriptions
4. Test navigation landmarks

**Color Contrast Testing**
1. Use WebAIM contrast checker
2. Test with color blindness simulators
3. Verify sufficient contrast ratios (4.5:1 minimum)

## 📊 Test Coverage

### Coverage Goals
- **Unit Tests**: 80%+ code coverage
- **Integration Tests**: 90%+ API endpoint coverage
- **E2E Tests**: 100% critical user paths
- **Accessibility**: WCAG 2.1 AA compliance

### Coverage Reports

**Generate Coverage Reports**
```bash
# Frontend coverage
cd frontend
npm test -- --coverage

# Backend coverage
cd retail-store-backend
npm test -- --coverage
```

## 🚀 Running Tests

### Development Testing
```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run specific test file
npm test -- ProductCard.test.jsx

# Run tests with coverage
npm test -- --coverage
```

### CI/CD Testing
```bash
# Install dependencies
npm install

# Run linting
npm run lint

# Run tests
npm test

# Run security scan
npm run security:scan

# Run accessibility audit
npm run accessibility:audit
```

## 🐛 Bug Reporting

### Test Failure Investigation

1. **Check Test Logs**
   - Review error messages
   - Check console output
   - Verify test data

2. **Debug Test Issues**
   - Add debug statements
   - Use browser dev tools
   - Check network requests

3. **Report Issues**
   - Document reproduction steps
   - Include error messages
   - Provide test environment details

## 📈 Performance Testing

### Load Testing
```bash
# Install Artillery
npm install -g artillery

# Run load test
artillery run load-test.yml
```

### Performance Metrics
- **Page Load Time**: < 3 seconds
- **API Response Time**: < 500ms
- **Database Query Time**: < 100ms
- **Memory Usage**: < 512MB

## ✅ Test Checklist

### Pre-Deployment Testing
- [ ] All unit tests pass
- [ ] Integration tests pass
- [ ] E2E tests pass
- [ ] Security scan clean
- [ ] Accessibility audit passes
- [ ] Performance benchmarks met
- [ ] Cross-browser compatibility
- [ ] Mobile responsiveness

### Post-Deployment Testing
- [ ] Production environment tests
- [ ] Database connectivity
- [ ] API endpoints accessible
- [ ] User registration/login
- [ ] Payment processing
- [ ] Email notifications
- [ ] Error handling

## 🎯 Best Practices

### Test Writing
1. **Write tests first** (TDD approach)
2. **Keep tests simple** and focused
3. **Use descriptive test names**
4. **Test edge cases** and error conditions
5. **Mock external dependencies**
6. **Clean up test data**

### Test Maintenance
1. **Update tests** when features change
2. **Remove obsolete tests**
3. **Refactor test code** regularly
4. **Monitor test performance**
5. **Review test coverage** regularly

## 📚 Resources

### Testing Documentation
- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Supertest Documentation](https://github.com/visionmedia/supertest)
- [OWASP Testing Guide](https://owasp.org/www-project-web-security-testing-guide/)

### Accessibility Resources
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [WebAIM Resources](https://webaim.org/)
- [Lighthouse Documentation](https://developers.google.com/web/tools/lighthouse)

Remember: Testing is an ongoing process. Regular testing ensures your application remains reliable, secure, and accessible to all users.

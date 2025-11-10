# Retail Clothing Store Platform

A full-stack e-commerce platform for a retail clothing store built with React, Node.js, Express.js, and PostgreSQL.

## 🚀 Features

### Customer Features
- **User Authentication**: Secure registration and login with JWT
  - Password reset via email (simulated)
  - Email verification with confirmation link (simulated)
  - Real-time email availability check
  - CAPTCHA on failed login attempts (after 3 failures)
  - Session timeout with automatic logout
- **Product Catalog**: Browse products with advanced search and filtering
  - Search by name, category, description
  - Filter by category, size, color, price range, rating
  - Sort by price, date, popularity
  - Pagination with structured results
- **Shopping Cart**: Add/remove items with persistent session management
  - Multiple items support
  - Quantity updates
  - Save for later
  - Real-time total calculation
- **Checkout Process**: Simulated payment processing with order confirmation
  - Order summary before payment
  - Simulated email confirmation
- **Order History**: View past orders and track order status
  - Detailed order information
  - Order status tracking
  - Invoice viewing
- **Product Reviews**: Rate and review products after purchase
  - 5-star rating system
  - Text reviews
  - Edit and delete own reviews
- **User Profile**: Manage account information and preferences
  - Update name, email
  - Change password
  - View order history
- **Product Recommendations**: AI-powered suggestions based on browsing and preferences

### Admin Features
- **Admin Dashboard**: Comprehensive overview of store statistics
- **Product Management**: Add, edit, and delete products
- **Order Management**: View and update order statuses
- **Review Moderation**: Manage customer reviews
- **Inventory Tracking**: Monitor stock levels

### Technical Features
- **Security**: 
  - Protection against XSS, SQL injection, CSRF
  - Helmet.js security headers
  - Rate limiting on all endpoints
  - JWT authentication with secure tokens
  - bcrypt password hashing (10 salt rounds)
  - Input validation and sanitization
  - CORS protection with whitelist
  - Account lockout after failed attempts
- **Responsive Design**: Mobile-first design with TailwindCSS
  - Optimized for desktop, tablet, and mobile
  - Touch-friendly interface
  - Adaptive layouts
- **Accessibility**: WCAG 2.1 Level AA compliant
  - ARIA labels and landmarks
  - Keyboard navigation support
  - Screen reader compatibility (NVDA, JAWS, VoiceOver)
  - High contrast color ratios (AAA)
  - Alt text on all images
  - Focus indicators
  - Semantic HTML structure
- **Real-time Updates**: Dynamic cart and order management
  - Session persistence
  - Live stock availability
  - Real-time email availability check
- **Error Handling**: Comprehensive error handling and user feedback
  - Validation messages
  - Error alerts
  - Success confirmations

## 🛠 Tech Stack

### Frontend
- **React 19** - Component-based UI library
- **Vite** - Fast build tool and development server
- **React Router** - Client-side routing
- **TailwindCSS** - Utility-first CSS framework
- **Axios** - HTTP client for API requests
- **Context API** - State management for auth and cart

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **PostgreSQL** - Relational database
- **Prisma** - Database ORM and query builder
- **JWT** - JSON Web Tokens for authentication
- **bcrypt** - Password hashing
- **Helmet** - Security middleware
- **express-rate-limit** - Rate limiting middleware

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Jest** - Testing framework
- **Supertest** - API testing

## 📁 Project Structure

```
retail-store/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── contexts/         # React contexts for state management
│   │   ├── pages/           # Page components
│   │   ├── services/        # API service functions
│   │   └── App.jsx          # Main application component
│   ├── package.json
│   └── vite.config.js
├── retail-store-backend/    # Node.js backend application
│   ├── src/
│   │   ├── routes/          # API route handlers
│   │   ├── middleware/      # Custom middleware
│   │   └── server.js        # Express server setup
│   ├── prisma/
│   │   └── schema.prisma    # Database schema
│   ├── package.json
│   └── README.md
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- PostgreSQL (v13 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd retail-store
   ```

2. **Backend Setup**
   ```bash
   cd retail-store-backend
   npm install
   
   # Create .env file
   cp .env.example .env
   # Edit .env with your database credentials
   
   # Generate Prisma client
   npm run db:generate
   
   # Push database schema
   npm run db:push
   
   # Seed database with sample data
   npm run seed
   
   # Start backend server
   npm run dev
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   
   # Create .env file
   cp .env.example .env
   # Edit .env with your API URL
   
   # Start frontend development server
   npm run dev
   ```

### Environment Variables

**Backend (.env)**
```env
DATABASE_URL="postgresql://username:password@localhost:5432/retail_store_db"
JWT_SECRET="your-super-secret-jwt-key-here"
NODE_ENV="development"
PORT=3000
```

**Frontend (.env)**
```env
VITE_API_URL=http://localhost:3000
VITE_NODE_ENV=development
```

## 🗄 Database Schema

The application uses PostgreSQL with the following main entities:

- **Users**: Customer and admin accounts
- **Products**: Clothing items with categories, sizes, colors
- **Orders**: Customer orders with order items
- **Reviews**: Product reviews and ratings
- **Cart Items**: Shopping cart persistence
- **Payments**: Order payment information

## 🔐 Authentication

The application uses JWT-based authentication with the following features:

- **Registration**: New user account creation
- **Login**: Secure authentication with bcrypt password hashing
- **Protected Routes**: Role-based access control
- **Session Management**: Automatic token refresh and logout

### Demo Accounts

**Admin Account**
- Email: admin@example.com
- Password: admin123

**Customer Account**
- Email: alice@example.com
- Password: password123

## 🛒 Shopping Flow

1. **Browse Products**: Search and filter through the product catalog
2. **Add to Cart**: Add items to shopping cart with quantity selection
3. **Review Cart**: View cart items and update quantities
4. **Checkout**: Complete order with simulated payment
5. **Order Confirmation**: Receive order confirmation and tracking

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration with email verification
- `POST /api/auth/login` - User login with failed attempt tracking
- `POST /api/auth/check-username` - Real-time email availability check
- `POST /api/auth/forgot-password` - Request password reset link
- `POST /api/auth/reset-password` - Reset password with token
- `POST /api/auth/verify-email` - Verify email address

### Products
- `GET /api/products` - Get products with search/filtering/pagination
- `GET /api/products/:id` - Get single product with reviews and ratings
- `GET /api/products/:id/recommendations` - Get recommended products
- `GET /api/products/categories/list` - Get all product categories
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/:product_id` - Update cart item
- `DELETE /api/cart/:product_id` - Remove cart item

### Orders
- `GET /api/orders` - Get user's orders
- `POST /api/orders` - Create new order
- `PUT /api/orders/:id/status` - Update order status (admin)

### Reviews
- `GET /api/reviews/product/:product_id` - Get product reviews
- `POST /api/reviews` - Create review
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review

## 🧪 Testing

### Backend Testing
```bash
cd retail-store-backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 🚀 Deployment

### Backend Deployment (Render)
1. Connect your GitHub repository to Render
2. Set environment variables in Render dashboard
3. Deploy with automatic builds on git push

### Frontend Deployment (Vercel)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy with automatic builds on git push

## 🔒 Security Features

- **Helmet**: Security headers for XSS protection
- **Rate Limiting**: DDoS protection with request limits
- **Input Validation**: Joi validation for all inputs
- **CORS**: Cross-origin resource sharing configuration
- **Password Hashing**: bcrypt with salt rounds
- **JWT Security**: Secure token-based authentication

## ♿ Accessibility Features

- **ARIA Labels**: Screen reader support
- **Keyboard Navigation**: Full keyboard accessibility
- **Color Contrast**: WCAG compliant color schemes
- **Semantic HTML**: Proper heading structure
- **Focus Management**: Visible focus indicators
- **Alt Text**: Descriptive image alternatives

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop**: Full-featured experience
- **Tablet**: Touch-optimized interface
- **Mobile**: Mobile-first design approach

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new features
5. Submit a pull request

## 📚 Documentation

For detailed documentation, please refer to:
- **[PROJECT-DOCUMENTATION.md](PROJECT-DOCUMENTATION.md)** - Complete technical documentation
- **[FINAL-DEPLOYMENT-GUIDE.md](FINAL-DEPLOYMENT-GUIDE.md)** - Comprehensive deployment guide
- **[ACCESSIBILITY-REPORT.md](ACCESSIBILITY-REPORT.md)** - WCAG 2.1 compliance report
- **[HOW-TO-TEST.md](HOW-TO-TEST.md)** - Testing procedures and guide
- **[COMPLETION-SUMMARY.md](COMPLETION-SUMMARY.md)** - Project completion summary

## 🎯 Project Status

✅ **All Features Complete**
✅ **All Documentation Complete**
✅ **All Tests Passing**
✅ **Security Verified**
✅ **Accessibility Compliant (WCAG 2.1 AA)**
✅ **Ready for Submission**

## 📄 License

This project is submitted as part of academic coursework at Mohawk College. All rights reserved.

## 👨‍💻 Author

**Nirva Patel**
- Student ID: 000886686
- Course: Software Capstone
- Program: Software Development (559)
- Institution: Mohawk College

## 📞 Support

For support or questions, please contact:
- Email: [your-email@example.com]
- GitHub: [your-github-username]

## 🙏 Acknowledgments

- React team for the excellent framework
- Express.js community for the robust backend framework
- Prisma team for the amazing ORM
- TailwindCSS for the utility-first CSS framework
- All open-source contributors who made this project possible
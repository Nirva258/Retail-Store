# Retail Clothing Store Platform

A full-stack e-commerce platform for a retail clothing store built with React, Node.js, Express.js, and PostgreSQL.

## 🚀 Features

### Customer Features
- **User Authentication**: Secure registration and login with JWT
- **Product Catalog**: Browse products with advanced search and filtering
- **Shopping Cart**: Add/remove items with persistent session management
- **Checkout Process**: Simulated payment processing with order confirmation
- **Order History**: View past orders and track order status
- **Product Reviews**: Rate and review products after purchase
- **User Profile**: Manage account information and preferences

### Admin Features
- **Admin Dashboard**: Comprehensive overview of store statistics
- **Product Management**: Add, edit, and delete products
- **Order Management**: View and update order statuses
- **Review Moderation**: Manage customer reviews
- **Inventory Tracking**: Monitor stock levels

### Technical Features
- **Security**: Helmet, rate limiting, input validation, CORS protection
- **Responsive Design**: Mobile-first design with TailwindCSS
- **Accessibility**: ARIA labels, keyboard navigation, screen reader support
- **Real-time Updates**: Dynamic cart and order management
- **Error Handling**: Comprehensive error handling and user feedback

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
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Products
- `GET /api/products` - Get products with search/filtering
- `GET /api/products/:id` - Get single product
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

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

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
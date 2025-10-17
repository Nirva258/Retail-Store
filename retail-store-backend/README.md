# Retail Store Backend API

Backend API for the retail clothing store platform built with Node.js, Express.js, and PostgreSQL.

## Features

- **Authentication**: JWT-based authentication with bcrypt password hashing
- **Product Management**: CRUD operations for products with search, filtering, and pagination
- **Shopping Cart**: Persistent cart functionality with session management
- **Order Management**: Complete order processing with simulated payment
- **Review System**: User reviews and ratings for products
- **Admin Dashboard**: Admin-only routes for inventory and review management
- **Security**: Helmet, rate limiting, input validation, and CORS protection

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT + bcrypt
- **Security**: Helmet, express-rate-limit, CORS

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/retail_store_db"
JWT_SECRET="your-super-secret-jwt-key-here"
NODE_ENV="development"
PORT=3000
```

### 3. Database Setup

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Seed database with sample data
npm run seed
```

### 4. Start Development Server

```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Products
- `GET /api/products` - Get all products (with search, filtering, pagination)
- `GET /api/products/:id` - Get single product
- `GET /api/products/categories/list` - Get product categories
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/:product_id` - Update cart item quantity
- `DELETE /api/cart/:product_id` - Remove item from cart
- `DELETE /api/cart` - Clear entire cart

### Orders
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:id` - Get single order
- `POST /api/orders` - Create new order (checkout)
- `PUT /api/orders/:id/status` - Update order status (admin only)
- `GET /api/orders/admin/all` - Get all orders (admin only)

### Reviews
- `GET /api/reviews/product/:product_id` - Get reviews for a product
- `GET /api/reviews/user` - Get user's reviews
- `POST /api/reviews` - Create review
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review
- `GET /api/reviews/admin/all` - Get all reviews (admin only)
- `DELETE /api/reviews/admin/:id` - Delete review (admin only)

### User Profile
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile
- `PUT /api/user/password` - Change password
- `GET /api/user/stats` - Get user statistics

## Sample Data

The seed script creates:
- 1 admin user (admin@example.com / admin123)
- 2 customer users (alice@example.com, bob@example.com / password123)
- 8 sample products across different categories
- Sample orders and reviews

## Security Features

- **Helmet**: Security headers
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **CORS**: Configurable origins
- **Input Validation**: Joi validation for request bodies
- **Password Hashing**: bcrypt with salt rounds
- **JWT Authentication**: Secure token-based authentication

## Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch
```

## Deployment

The application is designed to be deployed on Render with PostgreSQL database.

### Environment Variables for Production

```env
DATABASE_URL="postgresql://username:password@host:port/database"
JWT_SECRET="production-secret-key"
NODE_ENV="production"
PORT=3000
```

## API Documentation

All endpoints return JSON responses. Authentication is required for most endpoints using the `Authorization: Bearer <token>` header.

### Error Responses

```json
{
  "error": "Error message"
}
```

### Success Responses

```json
{
  "message": "Success message",
  "data": { ... }
}
```

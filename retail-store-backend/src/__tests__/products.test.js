const request = require('supertest');
const express = require('express');

// Mock Prisma Client
const mockPrisma = {
  product: {
    findMany: jest.fn(),
    findUnique: jest.fn(),
    count: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  },
};

jest.mock('../prisma/src/generated/prisma', () => ({
  PrismaClient: jest.fn(() => mockPrisma),
}));

// Mock auth middleware
jest.mock('../middleware/auth', () => ({
  authMiddleware: (req, res, next) => {
    req.user = { id: 1, email: 'admin@example.com', role: 'admin' };
    next();
  },
  adminMiddleware: (req, res, next) => next(),
}));

const productRoutes = require('../routes/productRoutes');

describe('Products API', () => {
  let app;

  beforeEach(() => {
    app = express();
    app.use(express.json());
    app.use((req, res, next) => {
      req.prisma = mockPrisma;
      next();
    });
    app.use('/api/products', productRoutes);
    jest.clearAllMocks();
  });

  describe('GET /api/products', () => {
    it('should return products with pagination', async () => {
      const mockProducts = [
        {
          id: 1,
          name: 'Test Product',
          price: 29.99,
          category: 'Shirts',
          variants: [],
          reviews: [],
        },
      ];

      mockPrisma.product.findMany.mockResolvedValue(mockProducts);
      mockPrisma.product.count.mockResolvedValue(1);

      const response = await request(app)
        .get('/api/products')
        .query({ page: 1, limit: 12 });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('products');
      expect(response.body).toHaveProperty('pagination');
      expect(response.body.products).toHaveLength(1);
    });

    it('should filter products by search query', async () => {
      const mockProducts = [
        {
          id: 1,
          name: 'Test Product',
          price: 29.99,
          variants: [],
          reviews: [],
        },
      ];

      mockPrisma.product.findMany.mockResolvedValue(mockProducts);
      mockPrisma.product.count.mockResolvedValue(1);

      const response = await request(app)
        .get('/api/products')
        .query({ search: 'Test' });

      expect(response.status).toBe(200);
      expect(mockPrisma.product.findMany).toHaveBeenCalled();
    });

    it('should filter products by category', async () => {
      mockPrisma.product.findMany.mockResolvedValue([]);
      mockPrisma.product.count.mockResolvedValue(0);

      const response = await request(app)
        .get('/api/products')
        .query({ category: 'Shirts' });

      expect(response.status).toBe(200);
      expect(mockPrisma.product.findMany).toHaveBeenCalled();
    });
  });

  describe('GET /api/products/:id', () => {
    it('should return a single product', async () => {
      const mockProduct = {
        id: 1,
        name: 'Test Product',
        price: 29.99,
        variants: [],
        reviews: [],
      };

      mockPrisma.product.findUnique.mockResolvedValue(mockProduct);

      const response = await request(app).get('/api/products/1');

      expect(response.status).toBe(200);
      expect(response.body.id).toBe(1);
      expect(response.body.name).toBe('Test Product');
    });

    it('should return 404 for non-existent product', async () => {
      mockPrisma.product.findUnique.mockResolvedValue(null);

      const response = await request(app).get('/api/products/999');

      expect(response.status).toBe(404);
      expect(response.body.error).toContain('not found');
    });
  });

  describe('GET /api/products/recommendations/:productId', () => {
    it('should return product recommendations', async () => {
      const mockProduct = {
        id: 1,
        category: 'Shirts',
        reviews: [],
      };

      const mockRecommendations = [
        {
          id: 2,
          name: 'Recommended Product',
          category: 'Shirts',
          variants: [],
          reviews: [],
        },
      ];

      mockPrisma.product.findUnique.mockResolvedValueOnce(mockProduct);
      mockPrisma.product.findMany.mockResolvedValue(mockRecommendations);

      const response = await request(app)
        .get('/api/products/recommendations/1')
        .query({ limit: 4 });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('recommendations');
    });
  });
});


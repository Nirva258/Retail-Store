const express = require("express");
const router = express.Router();
const { authMiddleware, adminMiddleware } = require("../middleware/auth");
const { validateProduct } = require("../middleware/security");

// Get all products with search, filtering, and pagination
router.get("/", async (req, res) => {
  try {
    const { 
      search, 
      category, 
      minPrice, 
      maxPrice, 
      size, 
      color, 
      page = 1, 
      limit = 12,
      sortBy = 'created_at',
      sortOrder = 'desc'
    } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    // Build where clause
    const where = {};
    
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } }
      ];
    }
    
    if (category && category !== 'All') {
      where.category = category;
    }
    
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = parseFloat(minPrice);
      if (maxPrice) where.price.lte = parseFloat(maxPrice);
    }
    
    if (size) {
      where.size = size;
    }
    
    if (color) {
      where.color = color;
    }

    const [products, total] = await Promise.all([
      req.prisma.product.findMany({
        where,
        skip,
        take: parseInt(limit),
        orderBy: { [sortBy]: sortOrder },
        include: {
          variants: true,  // Include product variants with sizes and colors
          reviews: {
            select: {
              rating: true,
              user: {
                select: {
                  name: true
                }
              }
            }
          }
        }
      }),
      req.prisma.product.count({ where })
    ]);

    // Calculate average rating for each product
    const productsWithRating = products.map(product => {
      const avgRating = product.reviews.length > 0 
        ? product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length
        : 0;
      
      return {
        ...product,
        averageRating: Math.round(avgRating * 10) / 10,
        reviewCount: product.reviews.length
      };
    });

    res.json({
      products: productsWithRating,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalItems: total,
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get single product by ID
router.get("/:id", async (req, res) => {
  try {
    const product = await req.prisma.product.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        variants: true,  // Include product variants with sizes and colors
        reviews: {
          include: {
            user: {
              select: {
                name: true
              }
            }
          },
          orderBy: { created_at: 'desc' }
        }
      }
    });

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    // Calculate average rating
    const avgRating = product.reviews.length > 0 
      ? product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length
      : 0;

    res.json({
      ...product,
      averageRating: Math.round(avgRating * 10) / 10,
      reviewCount: product.reviews.length
    });
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get product recommendations based on category and ratings
router.get("/recommendations/:productId", async (req, res) => {
  try {
    const productId = parseInt(req.params.productId);
    const limit = parseInt(req.query.limit) || 4;
    
    // Get the current product
    const currentProduct = await req.prisma.product.findUnique({
      where: { id: productId },
      include: { reviews: { select: { rating: true } } }
    });
    
    if (!currentProduct) {
      return res.status(404).json({ error: "Product not found" });
    }
    
    // Get recommended products: same category, high ratings, exclude current product
    const recommendations = await req.prisma.product.findMany({
      where: {
        category: currentProduct.category,
        id: { not: productId }
      },
      take: limit,
      include: {
        variants: true,
        reviews: {
          select: { rating: true }
        }
      },
      orderBy: [
        { created_at: 'desc' } // Most recent first
      ]
    });
    
    // Calculate average ratings and sort by rating
    const productsWithRating = recommendations.map(product => {
      const avgRating = product.reviews.length > 0 
        ? product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length
        : 0;
      
      return {
        ...product,
        averageRating: Math.round(avgRating * 10) / 10,
        reviewCount: product.reviews.length
      };
    }).sort((a, b) => b.averageRating - a.averageRating); // Sort by rating descending
    
    res.json({ recommendations: productsWithRating });
  } catch (error) {
    console.error("Error fetching recommendations:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get product categories
router.get("/categories/list", async (req, res) => {
  try {
    const categories = await req.prisma.product.findMany({
      select: { category: true },
      distinct: ['category']
    });
    
    res.json(categories.map(c => c.category));
  } catch (error) {
    console.error("Error fetching categories:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Admin routes for product management
router.post("/", authMiddleware, adminMiddleware, validateProduct, async (req, res) => {
  try {
    const { name, description, price, stock, category, size, color, image_url } = req.body;
    
    // Create product with variant
    const product = await req.prisma.product.create({
      data: {
        name,
        description,
        price: parseFloat(price),
        category,
        image_url,
        variants: {
          create: {
            size: size || null,
            color: color || null,
            stock: parseInt(stock) || 0,
            price: parseFloat(price),
            sku: `${name.replace(/\s+/g, '-').toUpperCase()}-${size || 'ONESIZE'}-${color || 'DEFAULT'}-${Date.now()}`
          }
        }
      },
      include: {
        variants: true
      }
    });
    
    res.status(201).json(product);
  } catch (error) {
    console.error("Error creating product:", error);
    res.status(500).json({ error: error.message || "Internal server error" });
  }
});

router.put("/:id", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { name, description, price, category, image_url } = req.body;
    
    // Update only Product fields (not variant fields)
    const product = await req.prisma.product.update({
      where: { id: parseInt(req.params.id) },
      data: {
        name,
        description,
        price: parseFloat(price),
        category,
        image_url
      },
      include: {
        variants: true
      }
    });
    
    res.json(product);
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).json({ error: error.message || "Internal server error" });
  }
});

router.delete("/:id", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    await req.prisma.product.delete({
      where: { id: parseInt(req.params.id) }
    });
    
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;

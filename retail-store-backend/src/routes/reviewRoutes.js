const express = require("express");
const router = express.Router();
const { authMiddleware, adminMiddleware } = require("../middleware/auth");
const { validateReview, reviewRateLimit } = require("../middleware/security");

// Get reviews for a product
router.get("/product/:product_id", async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [reviews, total] = await Promise.all([
      req.prisma.review.findMany({
        where: { product_id: parseInt(req.params.product_id) },
        include: {
          user: {
            select: {
              name: true
            }
          }
        },
        orderBy: { created_at: 'desc' },
        skip,
        take: parseInt(limit)
      }),
      req.prisma.review.count({
        where: { product_id: parseInt(req.params.product_id) }
      })
    ]);

    res.json({
      reviews,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalItems: total,
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    console.error("Error fetching reviews:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get user's reviews
router.get("/user", authMiddleware, async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [reviews, total] = await Promise.all([
      req.prisma.review.findMany({
        where: { user_id: req.user.id },
        include: {
          product: {
            select: {
              name: true,
              image_url: true,
              price: true
            }
          }
        },
        orderBy: { created_at: 'desc' },
        skip,
        take: parseInt(limit)
      }),
      req.prisma.review.count({
        where: { user_id: req.user.id }
      })
    ]);

    res.json({
      reviews,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalItems: total,
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    console.error("Error fetching user reviews:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Create review
router.post("/", authMiddleware, reviewRateLimit, validateReview, async (req, res) => {
  try {
    const { product_id, rating, comment } = req.body;

    // Validate rating
    if (rating < 1 || rating > 5) {
      return res.status(400).json({ error: "Rating must be between 1 and 5" });
    }

    // Check if product exists
    const product = await req.prisma.product.findUnique({
      where: { id: parseInt(product_id) }
    });

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    // Check if user has already reviewed this product
    const existingReview = await req.prisma.review.findFirst({
      where: {
          user_id: req.user.id,
          product_id: parseInt(product_id)
      }
    });

    if (existingReview) {
      return res.status(400).json({ error: "You have already reviewed this product" });
    }

    // Check if user has purchased this product (disabled for development)
    // In production, you may want to enable this to ensure only buyers can review
    if (process.env.NODE_ENV === 'production') {
      const hasPurchased = await req.prisma.orderItem.findFirst({
        where: {
          order: {
            user_id: req.user.id,
            status: { in: ["completed", "delivered"] }
          },
          variant: {
          product_id: parseInt(product_id)
          }
        }
      });

      if (!hasPurchased) {
        return res.status(400).json({ error: "You must purchase this product before reviewing" });
      }
    }

    const review = await req.prisma.review.create({
      data: {
        user_id: req.user.id,
        product_id: parseInt(product_id),
        rating: parseInt(rating),
        comment
      },
      include: {
        user: {
          select: {
            name: true
          }
        }
      }
    });

    res.status(201).json(review);
  } catch (error) {
    console.error("Error creating review:", error);
    
    // Handle Prisma unique constraint violation
    if (error.code === 'P2002') {
      return res.status(400).json({ error: "You have already reviewed this product" });
    }
    
    // Handle other Prisma errors
    if (error.code && error.code.startsWith('P')) {
      return res.status(400).json({ error: error.message || "Database error occurred" });
    }
    
    res.status(500).json({ error: error.message || "Internal server error" });
  }
});

// Update review
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const reviewId = parseInt(req.params.id);

    // Validate rating
    if (rating < 1 || rating > 5) {
      return res.status(400).json({ error: "Rating must be between 1 and 5" });
    }

    // Check if review exists and belongs to user
    const existingReview = await req.prisma.review.findFirst({
      where: {
        id: reviewId,
        user_id: req.user.id
      }
    });

    if (!existingReview) {
      return res.status(404).json({ error: "Review not found" });
    }

    const review = await req.prisma.review.update({
      where: { id: reviewId },
      data: {
        rating: parseInt(rating),
        comment
      },
      include: {
        user: {
          select: {
            name: true
          }
        }
      }
    });

    res.json(review);
  } catch (error) {
    console.error("Error updating review:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Delete review
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const reviewId = parseInt(req.params.id);

    // Check if review exists and belongs to user
    const existingReview = await req.prisma.review.findFirst({
      where: {
        id: reviewId,
        user_id: req.user.id
      }
    });

    if (!existingReview) {
      return res.status(404).json({ error: "Review not found" });
    }

    await req.prisma.review.delete({
      where: { id: reviewId }
    });

    res.json({ message: "Review deleted successfully" });
  } catch (error) {
    console.error("Error deleting review:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get all reviews (admin only)
router.get("/admin/all", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [reviews, total] = await Promise.all([
      req.prisma.review.findMany({
        include: {
          user: {
            select: {
              name: true,
              email: true
            }
          },
          product: {
            select: {
              name: true,
              image_url: true
            }
          }
        },
        orderBy: { created_at: 'desc' },
        skip,
        take: parseInt(limit)
      }),
      req.prisma.review.count()
    ]);

    res.json({
      reviews,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalItems: total,
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    console.error("Error fetching all reviews:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Delete review (admin only)
router.delete("/admin/:id", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const reviewId = parseInt(req.params.id);

    await req.prisma.review.delete({
      where: { id: reviewId }
    });

    res.json({ message: "Review deleted successfully" });
  } catch (error) {
    console.error("Error deleting review:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;

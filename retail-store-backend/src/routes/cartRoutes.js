const express = require("express");
const router = express.Router();
const { authMiddleware } = require("../middleware/auth");
const { cartRateLimit } = require("../middleware/security");

// Get user's cart
router.get("/", authMiddleware, async (req, res) => {
  try {
    const cartItems = await req.prisma.cartItem.findMany({
      where: { user_id: req.user.id },
      include: {
        product: {
          include: {
            reviews: {
              select: {
                rating: true
              }
            }
          }
        }
      }
    });

    // Calculate total and add average rating to each item
    const cartWithDetails = cartItems.map(item => {
      const avgRating = item.product.reviews.length > 0 
        ? item.product.reviews.reduce((sum, review) => sum + review.rating, 0) / item.product.reviews.length
        : 0;
      
      return {
        ...item,
        product: {
          ...item.product,
          averageRating: Math.round(avgRating * 10) / 10
        }
      };
    });

    const total = cartWithDetails.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

    res.json({
      items: cartWithDetails,
      total: Math.round(total * 100) / 100
    });
  } catch (error) {
    console.error("Error fetching cart:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Add item to cart
router.post("/add", authMiddleware, cartRateLimit, async (req, res) => {
  try {
    const { product_id, quantity = 1 } = req.body;

    // Check if product exists and has stock
    const product = await req.prisma.product.findUnique({
      where: { id: parseInt(product_id) }
    });

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    if (product.stock < quantity) {
      return res.status(400).json({ error: "Insufficient stock" });
    }

    // Check if item already exists in cart
    const existingItem = await req.prisma.cartItem.findUnique({
      where: {
        user_id_product_id: {
          user_id: req.user.id,
          product_id: parseInt(product_id)
        }
      }
    });

    if (existingItem) {
      // Update quantity
      const newQuantity = existingItem.quantity + quantity;
      if (newQuantity > product.stock) {
        return res.status(400).json({ error: "Insufficient stock" });
      }

      const updatedItem = await req.prisma.cartItem.update({
        where: {
          user_id_product_id: {
            user_id: req.user.id,
            product_id: parseInt(product_id)
          }
        },
        data: { quantity: newQuantity },
        include: { product: true }
      });

      res.json(updatedItem);
    } else {
      // Create new cart item
      const newItem = await req.prisma.cartItem.create({
        data: {
          user_id: req.user.id,
          product_id: parseInt(product_id),
          quantity
        },
        include: { product: true }
      });

      res.status(201).json(newItem);
    }
  } catch (error) {
    console.error("Error adding to cart:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Update cart item quantity
router.put("/:product_id", authMiddleware, async (req, res) => {
  try {
    const { quantity } = req.body;
    const product_id = parseInt(req.params.product_id);

    if (quantity <= 0) {
      // Remove item from cart
      await req.prisma.cartItem.delete({
        where: {
          user_id_product_id: {
            user_id: req.user.id,
            product_id
          }
        }
      });
      return res.json({ message: "Item removed from cart" });
    }

    // Check stock availability
    const product = await req.prisma.product.findUnique({
      where: { id: product_id }
    });

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    if (product.stock < quantity) {
      return res.status(400).json({ error: "Insufficient stock" });
    }

    const updatedItem = await req.prisma.cartItem.update({
      where: {
        user_id_product_id: {
          user_id: req.user.id,
          product_id
        }
      },
      data: { quantity },
      include: { product: true }
    });

    res.json(updatedItem);
  } catch (error) {
    console.error("Error updating cart item:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Remove item from cart
router.delete("/:product_id", authMiddleware, async (req, res) => {
  try {
    const product_id = parseInt(req.params.product_id);

    await req.prisma.cartItem.delete({
      where: {
        user_id_product_id: {
          user_id: req.user.id,
          product_id
        }
      }
    });

    res.json({ message: "Item removed from cart" });
  } catch (error) {
    console.error("Error removing from cart:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Clear entire cart
router.delete("/", authMiddleware, async (req, res) => {
  try {
    await req.prisma.cartItem.deleteMany({
      where: { user_id: req.user.id }
    });

    res.json({ message: "Cart cleared" });
  } catch (error) {
    console.error("Error clearing cart:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;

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
        variant: {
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
        }
      }
    });

    // Calculate total and add average rating to each item
    const cartWithDetails = cartItems.map(item => {
      const avgRating = item.variant.product.reviews.length > 0 
        ? item.variant.product.reviews.reduce((sum, review) => sum + review.rating, 0) / item.variant.product.reviews.length
        : 0;
      
      return {
        ...item,
        variant: {
          ...item.variant,
          product: {
            ...item.variant.product,
            averageRating: Math.round(avgRating * 10) / 10
          }
        }
      };
    });

    const total = cartWithDetails.reduce((sum, item) => sum + ((item.variant.price || item.variant.product.price) * item.quantity), 0);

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
    const { variant_id, quantity = 1 } = req.body;

    // Verify user exists in database
    const user = await req.prisma.user.findUnique({
      where: { id: req.user.id }
    });

    if (!user) {
      return res.status(401).json({ error: "User not found. Please log in again." });
    }

    // Check if variant exists and has stock
    const productVariant = await req.prisma.productVariant.findUnique({
      where: { id: parseInt(variant_id) },
      include: { product: true }
    });

    if (!productVariant) {
      return res.status(404).json({ error: "Product variant not found" });
    }

    if (productVariant.stock < quantity) {
      return res.status(400).json({ error: "Insufficient stock" });
    }

    // Check if item already exists in cart
    const existingItem = await req.prisma.cartItem.findUnique({
      where: {
        user_id_variant_id: {
          user_id: req.user.id,
          variant_id: parseInt(variant_id)
        }
      }
    });

    if (existingItem) {
      // Update quantity
      const newQuantity = existingItem.quantity + quantity;
      if (newQuantity > productVariant.stock) {
        return res.status(400).json({ error: "Insufficient stock" });
      }

      const updatedItem = await req.prisma.cartItem.update({
        where: {
          user_id_variant_id: {
            user_id: req.user.id,
            variant_id: parseInt(variant_id)
          }
        },
        data: { quantity: newQuantity },
        include: { 
          variant: { 
            include: { product: true } 
          } 
        }
      });

      res.json(updatedItem);
    } else {
      // Create new cart item
      const newItem = await req.prisma.cartItem.create({
        data: {
          user_id: req.user.id,
          variant_id: parseInt(variant_id),
          quantity
        },
        include: { 
          variant: { 
            include: { product: true } 
          } 
        }
      });

      res.status(201).json(newItem);
    }
  } catch (error) {
    console.error("Error adding to cart:", error);
    
    // Handle foreign key constraint violation
    if (error.code === 'P2003') {
      return res.status(401).json({ 
        error: "User session invalid. Please log out and log in again." 
      });
    }
    
    res.status(500).json({ error: "Internal server error" });
  }
});

// Update cart item quantity
router.put("/:variant_id", authMiddleware, async (req, res) => {
  try {
    const { quantity } = req.body;
    const variant_id = parseInt(req.params.variant_id);

    if (quantity <= 0) {
      // Remove item from cart
      await req.prisma.cartItem.delete({
        where: {
          user_id_variant_id: {
            user_id: req.user.id,
            variant_id
          }
        }
      });
      return res.json({ message: "Item removed from cart" });
    }

    // Check stock availability
    const productVariant = await req.prisma.productVariant.findUnique({
      where: { id: variant_id },
      include: { product: true }
    });

    if (!productVariant) {
      return res.status(404).json({ error: "Product variant not found" });
    }

    if (productVariant.stock < quantity) {
      return res.status(400).json({ error: "Insufficient stock" });
    }

    const updatedItem = await req.prisma.cartItem.update({
      where: {
        user_id_variant_id: {
          user_id: req.user.id,
          variant_id
        }
      },
      data: { quantity },
      include: { 
        variant: { 
          include: { product: true } 
        } 
      }
    });

    res.json(updatedItem);
  } catch (error) {
    console.error("Error updating cart item:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Remove item from cart
router.delete("/:variant_id", authMiddleware, async (req, res) => {
  try {
    const variant_id = parseInt(req.params.variant_id);

    await req.prisma.cartItem.delete({
      where: {
        user_id_variant_id: {
          user_id: req.user.id,
          variant_id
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

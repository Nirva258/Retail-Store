const express = require("express");
const router = express.Router();
const { authMiddleware, adminMiddleware } = require("../middleware/auth");

// Get user's orders
router.get("/", authMiddleware, async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [orders, total] = await Promise.all([
      req.prisma.order.findMany({
        where: { user_id: req.user.id },
        include: {
          order_items: {
            include: {
              variant: {
                include: {
                  product: {
                    select: {
                      name: true,
                      image_url: true,
                      price: true
                    }
                  }
                }
              }
            }
          },
          payment: true
        },
        orderBy: { created_at: 'desc' },
        skip,
        take: parseInt(limit)
      }),
      req.prisma.order.count({
        where: { user_id: req.user.id }
      })
    ]);

    res.json({
      orders,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalItems: total,
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get single order
router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const order = await req.prisma.order.findFirst({
      where: { 
        id: parseInt(req.params.id),
        user_id: req.user.role === 'admin' ? undefined : req.user.id
      },
      include: {
        user: {
          select: {
            name: true,
            email: true
          }
        },
        order_items: {
          include: {
            variant: {
              include: {
                product: true
              }
            }
          }
        },
        payment: true
      }
    });

    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    res.json(order);
  } catch (error) {
    console.error("Error fetching order:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Create new order (checkout)
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { payment_method = "credit_card" } = req.body;

    // Get user's cart
    const cartItems = await req.prisma.cartItem.findMany({
      where: { user_id: req.user.id },
      include: { 
        variant: { 
          include: { product: true } 
        } 
      }
    });

    if (cartItems.length === 0) {
      return res.status(400).json({ error: "Cart is empty" });
    }

    // Calculate total and check stock
    let total = 0;
    for (const item of cartItems) {
      if (item.variant.stock < item.quantity) {
        return res.status(400).json({ 
          error: `Insufficient stock for ${item.variant.product.name}` 
        });
      }
      total += (item.variant.price || item.variant.product.price) * item.quantity;
    }

    // Create order in transaction
    const result = await req.prisma.$transaction(async (tx) => {
      // Create order
      const order = await tx.order.create({
        data: {
          user_id: req.user.id,
          total: Math.round(total * 100) / 100,
          status: "pending"
        }
      });

      // Create order items and update stock
      const orderItems = [];
      for (const item of cartItems) {
        const orderItem = await tx.orderItem.create({
          data: {
            order_id: order.id,
            variant_id: item.variant_id,
            quantity: item.quantity,
            price: item.variant.price || item.variant.product.price
          }
        });
        orderItems.push(orderItem);

        // Update variant stock
        await tx.productVariant.update({
          where: { id: item.variant_id },
          data: {
            stock: {
              decrement: item.quantity
            }
          }
        });
      }

      // Create payment record
      const payment = await tx.payment.create({
        data: {
          order_id: order.id,
          amount: order.total,
          payment_method,
          transaction_id: `TXN${Date.now()}${Math.random().toString(36).substr(2, 9)}`,
          status: "success" // Simulated successful payment
        }
      });

      // Clear cart
      await tx.cartItem.deleteMany({
        where: { user_id: req.user.id }
      });

      return { order, orderItems, payment };
    });

    res.status(201).json({
      message: "Order created successfully",
      order: result.order,
      payment: result.payment
    });
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Update order status (admin only)
router.put("/:id/status", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { status } = req.body;
    const orderId = parseInt(req.params.id);

    const validStatuses = ["pending", "processing", "shipped", "delivered", "cancelled"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    const order = await req.prisma.order.update({
      where: { id: orderId },
      data: { status },
      include: {
        user: {
          select: {
            name: true,
            email: true
          }
        },
        order_items: {
          include: {
            variant: {
              include: {
                product: true
              }
            }
          }
        }
      }
    });

    res.json(order);
  } catch (error) {
    console.error("Error updating order status:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get all orders (admin only)
router.get("/admin/all", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { page = 1, limit = 20, status } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const where = status ? { status } : {};

    const [orders, total] = await Promise.all([
      req.prisma.order.findMany({
        where,
        include: {
          user: {
            select: {
              name: true,
              email: true
            }
          },
          order_items: {
            include: {
              variant: {
                include: {
                  product: {
                    select: {
                      name: true,
                      price: true,
                      image_url: true
                    }
                  }
                }
              }
            }
          },
          payment: true
        },
        orderBy: { created_at: 'desc' },
        skip,
        take: parseInt(limit)
      }),
      req.prisma.order.count({ where })
    ]);

    res.json({
      orders,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalItems: total,
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    console.error("Error fetching all orders:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;

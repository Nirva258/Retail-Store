const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { validateRegistration, validateLogin, authRateLimit } = require("../middleware/security");
const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "supersecret";

// Register
router.post("/register", authRateLimit, validateRegistration, async (req, res, next) => {
  const { name, email, password } = req.body;
  try {
    const existingUser = await req.prisma.user.findUnique({ where: { email } });
    if (existingUser) return res.status(400).json({ error: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    await req.prisma.user.create({
      data: { name, email, password_hash: hashedPassword, role: "customer" },
    });

    res.status(201).json({ message: "User registered!" });
  } catch (err) {
    console.error("Error in /register:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// Login
router.post("/login", authRateLimit, validateLogin, async (req, res, next) => {
  const { email, password } = req.body;
  try {
    const user = await req.prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(400).json({ error: "User not found" });

    const isValid = await bcrypt.compare(password, user.password_hash);
    if (!isValid) return res.status(400).json({ error: "Invalid password" });

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: "1h" });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    console.error("Error in /login:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
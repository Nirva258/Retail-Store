const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const { validateRegistration, validateLogin, authRateLimit } = require("../middleware/security");
const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "supersecret";

// In-memory store for login attempts (in production, use Redis or database)
const loginAttempts = new Map();
const MAX_LOGIN_ATTEMPTS = 3;
const LOCKOUT_DURATION = 15 * 60 * 1000; // 15 minutes

// Check username availability
router.post("/check-username", async (req, res) => {
  try {
    const { email } = req.body;
    const existingUser = await req.prisma.user.findUnique({ where: { email } });
    res.json({ available: !existingUser });
  } catch (err) {
    console.error("Error checking username:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// Register with email verification
router.post("/register", authRateLimit, validateRegistration, async (req, res, next) => {
  const { name, email, password } = req.body;
  try {
    const existingUser = await req.prisma.user.findUnique({ where: { email } });
    if (existingUser) return res.status(400).json({ error: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await req.prisma.user.create({
      data: { name, email, password_hash: hashedPassword, role: "customer", email_verified: false },
    });

    // In a real application, send verification email here
    // For demo purposes, we'll auto-verify or simulate email verification
    console.log(`📧 [SIMULATED] Verification email sent to ${email}`);
    console.log(`📧 [SIMULATED] Verification link: http://localhost:5173/verify-email?token=${crypto.randomBytes(32).toString('hex')}`);

    res.status(201).json({ 
      message: "User registered! Please check your email to verify your account.",
      userId: user.id 
    });
  } catch (err) {
    console.error("Error in /register:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// Login with failed attempt tracking and CAPTCHA requirement
router.post("/login", authRateLimit, validateLogin, async (req, res, next) => {
  const { email, password, captchaToken } = req.body;
  
  try {
    // Check login attempts
    const attemptKey = email.toLowerCase();
    const attempts = loginAttempts.get(attemptKey) || { count: 0, lockedUntil: null };
    
    // Check if account is locked
    if (attempts.lockedUntil && Date.now() < attempts.lockedUntil) {
      const remainingTime = Math.ceil((attempts.lockedUntil - Date.now()) / 60000);
      return res.status(429).json({ 
        error: `Too many failed attempts. Account locked for ${remainingTime} more minutes.`,
        requiresCaptcha: true,
        lockedUntil: attempts.lockedUntil
      });
    }

    // Require CAPTCHA after 3 failed attempts
    if (attempts.count >= MAX_LOGIN_ATTEMPTS && !captchaToken) {
      return res.status(400).json({ 
        error: "CAPTCHA verification required",
        requiresCaptcha: true 
      });
    }

    const user = await req.prisma.user.findUnique({ where: { email } });
    if (!user) {
      // Increment failed attempts
      loginAttempts.set(attemptKey, {
        count: attempts.count + 1,
        lockedUntil: attempts.count + 1 >= MAX_LOGIN_ATTEMPTS ? Date.now() + LOCKOUT_DURATION : null
      });
      return res.status(400).json({ 
        error: "Invalid email or password",
        requiresCaptcha: attempts.count + 1 >= MAX_LOGIN_ATTEMPTS
      });
    }

    const isValid = await bcrypt.compare(password, user.password_hash);
    if (!isValid) {
      // Increment failed attempts
      loginAttempts.set(attemptKey, {
        count: attempts.count + 1,
        lockedUntil: attempts.count + 1 >= MAX_LOGIN_ATTEMPTS ? Date.now() + LOCKOUT_DURATION : null
      });
      return res.status(400).json({ 
        error: "Invalid email or password",
        requiresCaptcha: attempts.count + 1 >= MAX_LOGIN_ATTEMPTS
      });
    }

    // Successful login - reset attempts
    loginAttempts.delete(attemptKey);

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: "1h" });
    res.json({ 
      token, 
      user: { id: user.id, name: user.name, email: user.email, role: user.role } 
    });
  } catch (err) {
    console.error("Error in /login:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// Request password reset
router.post("/forgot-password", authRateLimit, async (req, res) => {
  const { email } = req.body;
  
  try {
    const user = await req.prisma.user.findUnique({ where: { email } });
    
    // Always return success to prevent email enumeration
    if (!user) {
      return res.json({ message: "If the email exists, a reset link has been sent." });
    }

    // Generate reset token
    const resetToken = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 3600000); // 1 hour from now

    // Store reset token in database
    await req.prisma.passwordResetToken.create({
      data: {
        user_id: user.id,
        token: resetToken,
        expires_at: expiresAt,
        used: false
      }
    });

    // In a real application, send email here
    console.log(`📧 [SIMULATED] Password reset email sent to ${email}`);
    console.log(`📧 [SIMULATED] Reset link: http://localhost:5173/reset-password?token=${resetToken}`);
    console.log(`📧 [SIMULATED] Token expires at: ${expiresAt.toISOString()}`);

    res.json({ message: "If the email exists, a reset link has been sent." });
  } catch (err) {
    console.error("Error in /forgot-password:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// Reset password with token
router.post("/reset-password", authRateLimit, async (req, res) => {
  const { token, newPassword } = req.body;
  
  try {
    if (!token || !newPassword) {
      return res.status(400).json({ error: "Token and new password are required" });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ error: "Password must be at least 6 characters long" });
    }

    // Find valid reset token
    const resetToken = await req.prisma.passwordResetToken.findUnique({
      where: { token },
      include: { user: true }
    });

    if (!resetToken) {
      return res.status(400).json({ error: "Invalid or expired reset token" });
    }

    if (resetToken.used) {
      return res.status(400).json({ error: "Reset token has already been used" });
    }

    if (new Date() > resetToken.expires_at) {
      return res.status(400).json({ error: "Reset token has expired" });
    }

    // Hash new password and update user
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await req.prisma.user.update({
      where: { id: resetToken.user_id },
      data: { password_hash: hashedPassword }
    });

    // Mark token as used
    await req.prisma.passwordResetToken.update({
      where: { id: resetToken.id },
      data: { used: true }
    });

    console.log(`✅ Password reset successful for user: ${resetToken.user.email}`);

    res.json({ message: "Password reset successful. You can now login with your new password." });
  } catch (err) {
    console.error("Error in /reset-password:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

// Verify email (simulated)
router.post("/verify-email", async (req, res) => {
  const { token } = req.body;
  
  try {
    // In a real application, validate the token and update user
    console.log(`✅ [SIMULATED] Email verified with token: ${token}`);
    
    res.json({ message: "Email verified successfully!" });
  } catch (err) {
    console.error("Error in /verify-email:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
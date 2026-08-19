const express = require("express");
const {
  signup,
  login,
  logout,
  getMe,
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Register User
router.post("/signup", signup);

// Login User
router.post("/login", login);

// Logout User
router.post("/logout", protect, logout);

router.get("/me", protect, getMe);

module.exports = router;
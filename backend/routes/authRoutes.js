const express = require("express");
const router = express.Router();

const {
  loginUser,
  getProfile,
  changePassword,
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");

// =======================
// Public Route
// =======================

// Login (Admin, Teacher, Student)
router.post("/login", loginUser);

// =======================
// Protected Routes
// =======================

// Get Logged-in User Profile
router.get("/profile", authMiddleware, getProfile);

// Change Own Password
router.put("/change-password", authMiddleware, changePassword);

router.get("/test", (req, res) => {
  res.json({
    success: true,
    message: "Auth Routes Working 🚀",
  });
});

module.exports = router;
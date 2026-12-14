const express = require("express");
const router = express.Router();

const {
  getDashboard,
  getProfile,
  updateProfile,
  changePassword,
  getAttendance,
  getMarks,
} = require("../controllers/studentController");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// ======================================
// Student Dashboard
// ======================================
router.get(
  "/dashboard",
  authMiddleware,
  authorizeRoles("student"),
  getDashboard
);

// ======================================
// Student Profile
// ======================================
router.get(
  "/profile",
  authMiddleware,
  authorizeRoles("student"),
  getProfile
);

router.put(
  "/profile",
  authMiddleware,
  authorizeRoles("student"),
  updateProfile
);

router.put(
  "/change-password",
  authMiddleware,
  authorizeRoles("student"),
  changePassword
);

// ======================================
// Student Attendance
// ======================================
router.get(
  "/attendance",
  authMiddleware,
  authorizeRoles("student"),
  getAttendance
);

// ======================================
// Student Marks
// ======================================
router.get(
  "/marks",
  authMiddleware,
  authorizeRoles("student"),
  getMarks
);

module.exports = router;
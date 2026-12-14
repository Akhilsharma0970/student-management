const express = require("express");
const router = express.Router();

const {
  uploadMarks,
  getStudentMarks,
  getClassMarks,
  getAllMarks,
  updateMarks,
  deleteMarks,
} = require("../controllers/marksController");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// ==========================
// Admin Route
// ==========================

// View All Student Marks
router.get(
  "/",
  authMiddleware,
  authorizeRoles("admin"),
  getAllMarks
);

// ==========================
// Teacher Routes
// ==========================

// Upload Marks
router.post(
  "/",
  authMiddleware,
  authorizeRoles("teacher"),
  uploadMarks
);

// View Class Marks
router.get(
  "/class",
  authMiddleware,
  authorizeRoles("teacher"),
  getClassMarks
);

// Update Marks
router.put(
  "/:id",
  authMiddleware,
  authorizeRoles("teacher"),
  updateMarks
);

// Delete Marks
router.delete(
  "/:id",
  authMiddleware,
  authorizeRoles("teacher"),
  deleteMarks
);

// ==========================
// Student Route
// ==========================

// View Own Marks
router.get(
  "/student",
  authMiddleware,
  authorizeRoles("student"),
  getStudentMarks
);

module.exports = router;
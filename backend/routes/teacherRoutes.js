const express = require("express");
const router = express.Router();


const {
  getDashboard,
  getProfile,
  updateProfile,
  changePassword,
  getAssignedStudents,
  markAttendance,
} = require("../controllers/teacherController");


const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");


// ======================
// Dashboard
// ======================

router.get(
  "/dashboard",
  authMiddleware,
  authorizeRoles("teacher"),
  getDashboard
);



// ======================
// Profile
// ======================


router.get(
  "/profile",
  authMiddleware,
  authorizeRoles("teacher"),
  getProfile
);



router.put(
  "/profile",
  authMiddleware,
  authorizeRoles("teacher"),
  updateProfile
);



router.put(
  "/change-password",
  authMiddleware,
  authorizeRoles("teacher"),
  changePassword
);



// ======================
// Students
// ======================


router.get(
  "/students",
  authMiddleware,
  authorizeRoles("teacher"),
  getAssignedStudents
);



// ======================
// Attendance
// ======================


router.post(
  "/attendance",
  authMiddleware,
  authorizeRoles("teacher"),
  markAttendance
);



module.exports = router;
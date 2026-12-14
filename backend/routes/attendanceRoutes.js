const express = require("express");
const router = express.Router();


// ================================
// Controllers
// ================================
const {
  markStudentAttendance,
  getStudentAttendance,
  getClassAttendance,
  updateStudentAttendance,
  deleteStudentAttendance,
} = require("../controllers/attendanceController");


// ================================
// Middleware
// ================================
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");




// ======================================
// Teacher Mark Attendance
// POST /api/attendance
// ======================================
router.post(
  "/",
  authMiddleware,
  authorizeRoles("teacher"),
  markStudentAttendance
);




// ======================================
// Student Get Own Attendance
// GET /api/attendance/student
// ======================================
router.get(
  "/student",
  authMiddleware,
  authorizeRoles("student"),
  getStudentAttendance
);




// ======================================
// Teacher/Admin Get All Attendance
// GET /api/attendance/class
// ======================================
router.get(
  "/class",
  authMiddleware,
  authorizeRoles("teacher", "admin"),
  getClassAttendance
);




// ======================================
// Update Attendance
// PUT /api/attendance/:id
// ======================================
router.put(
  "/:id",
  authMiddleware,
  authorizeRoles("teacher"),
  updateStudentAttendance
);




// ======================================
// Delete Attendance
// DELETE /api/attendance/:id
// ======================================
router.delete(
  "/:id",
  authMiddleware,
  authorizeRoles("teacher"),
  deleteStudentAttendance
);



module.exports = router;
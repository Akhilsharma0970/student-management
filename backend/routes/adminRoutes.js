const express = require("express");
const router = express.Router();


// ======================
// Controllers
// ======================


// Student Controller
const {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} = require("../controllers/admin/studentController");



// Teacher Controller
const {
  createTeacher,
  getAllTeachers,
  getTeacherById,
  updateTeacher,
  deleteTeacher,
} = require("../controllers/admin/teacherController");



// Dashboard Controller
const {
  getDashboard,
} = require("../controllers/admin/dashboardController");



// Marks Controller
const {
  getAllMarks,
} = require("../controllers/marksController");




// ======================
// Middleware
// ======================

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");





// ======================
// Dashboard
// ======================

router.get(

  "/dashboard",

  authMiddleware,

  authorizeRoles("admin"),

  getDashboard

);







// ======================
// Student Routes
// ======================


router.post(

  "/students",

  authMiddleware,

  authorizeRoles("admin"),

  createStudent

);



router.get(

  "/students",

  authMiddleware,

  authorizeRoles("admin"),

  getAllStudents

);



router.get(

  "/students/:id",

  authMiddleware,

  authorizeRoles("admin"),

  getStudentById

);



router.put(

  "/students/:id",

  authMiddleware,

  authorizeRoles("admin"),

  updateStudent

);



router.delete(

  "/students/:id",

  authMiddleware,

  authorizeRoles("admin"),

  deleteStudent

);








// ======================
// Teacher Routes
// ======================


router.post(

  "/teachers",

  authMiddleware,

  authorizeRoles("admin"),

  createTeacher

);



router.get(

  "/teachers",

  authMiddleware,

  authorizeRoles("admin"),

  getAllTeachers

);



router.get(

  "/teachers/:id",

  authMiddleware,

  authorizeRoles("admin"),

  getTeacherById

);



router.put(

  "/teachers/:id",

  authMiddleware,

  authorizeRoles("admin"),

  updateTeacher

);



router.delete(

  "/teachers/:id",

  authMiddleware,

  authorizeRoles("admin"),

  deleteTeacher

);







// ======================
// Marks Routes
// ======================


router.get(

  "/marks",

  authMiddleware,

  authorizeRoles("admin"),

  getAllMarks

);






module.exports = router;
const express = require("express");

const router = express.Router();



const {

    markTeacherAttendance,
    getTeacherAttendance,
    updateTeacherAttendance,
    deleteTeacherAttendance

} = require("../controllers/teacherAttendanceController");



const authMiddleware = require("../middleware/authMiddleware");

const authorizeRoles = require("../middleware/roleMiddleware");





// ======================================
// Admin Mark Teacher Attendance
// ======================================

router.post(
    "/",
    authMiddleware,
    authorizeRoles("admin"),
    markTeacherAttendance
);





// ======================================
// Admin Get Teacher Attendance
// ======================================

router.get(
    "/",
    authMiddleware,
    authorizeRoles("admin"),
    getTeacherAttendance
);





// ======================================
// Admin Update Teacher Attendance
// ======================================

router.put(
    "/:id",
    authMiddleware,
    authorizeRoles("admin"),
    updateTeacherAttendance
);





// ======================================
// Admin Delete Teacher Attendance
// ======================================

router.delete(
    "/:id",
    authMiddleware,
    authorizeRoles("admin"),
    deleteTeacherAttendance
);





module.exports = router;
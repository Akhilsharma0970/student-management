const User = require("../../models/User");
const Teacher = require("../../models/Teacher");

// ======================================
// Create Teacher
// ======================================
const createTeacher = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      employeeId,
      department,
      designation,
      qualification,
      experience,
      gender,
      dateOfBirth,
      phone,
      address,
      salary,
      assignedCourse,
      assignedSemester,
      assignedSection,
      joiningDate,
    } = req.body;

    // Required Fields Validation
    if (
      !name ||
      !email ||
      !password ||
      !employeeId ||
      !department ||
      !designation ||
      !qualification ||
      !gender ||
      !dateOfBirth ||
      !phone ||
      !address ||
      !salary ||
      !assignedCourse ||
      !assignedSemester ||
      !assignedSection
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    // Check Email
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists.",
      });
    }

    // Check Employee ID
    const existingTeacher = await Teacher.findOne({ employeeId });

    if (existingTeacher) {
      return res.status(400).json({
        success: false,
        message: "Employee ID already exists.",
      });
    }

    // Create User
    const user = await User.create({
      name,
      email,
      password,
      role: "teacher",
    });

    // Create Teacher Profile
    const teacher = await Teacher.create({
      user: user._id,
      employeeId,
      department,
      designation,
      qualification,
      experience,
      gender,
      dateOfBirth,
      phone,
      address,
      salary,
      assignedCourse,
      assignedSemester,
      assignedSection,
      joiningDate,
    });

    res.status(201).json({
      success: true,
      message: "Teacher created successfully.",
      teacher,
    });
  } catch (error) {
    console.error("Create Teacher Error:", error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ======================================
// Get All Teachers
// ======================================
const getAllTeachers = async (req, res) => {
  try {
    const teachers = await Teacher.find()
      .populate("user", "name email role")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: teachers.length,
      teachers,
    });
  } catch (error) {
    console.error("Get Teachers Error:", error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ======================================
// Get Teacher By ID
// ======================================
const getTeacherById = async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id)
      .populate("user", "name email role");

    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: "Teacher not found.",
      });
    }

    res.status(200).json({
      success: true,
      teacher,
    });
  } catch (error) {
    console.error("Get Teacher Error:", error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ======================================
// Update Teacher
// ======================================
const updateTeacher = async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id);

    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: "Teacher not found.",
      });
    }

    const user = await User.findById(teacher.user);

    if (user) {
      user.name = req.body.name || user.name;
      user.email = req.body.email || user.email;

      await user.save();
    }

    teacher.employeeId =
      req.body.employeeId || teacher.employeeId;

    teacher.department =
      req.body.department || teacher.department;

    teacher.designation =
      req.body.designation || teacher.designation;

    teacher.qualification =
      req.body.qualification || teacher.qualification;

    teacher.experience =
      req.body.experience ?? teacher.experience;

    teacher.gender =
      req.body.gender || teacher.gender;

    teacher.dateOfBirth =
      req.body.dateOfBirth || teacher.dateOfBirth;

    teacher.phone =
      req.body.phone || teacher.phone;

    teacher.address =
      req.body.address || teacher.address;

    teacher.salary =
      req.body.salary ?? teacher.salary;

    teacher.assignedCourse =
      req.body.assignedCourse || teacher.assignedCourse;

    teacher.assignedSemester =
      req.body.assignedSemester || teacher.assignedSemester;

    teacher.assignedSection =
      req.body.assignedSection || teacher.assignedSection;

    teacher.joiningDate =
      req.body.joiningDate || teacher.joiningDate;

    await teacher.save();

    res.status(200).json({
      success: true,
      message: "Teacher updated successfully.",
      teacher,
    });
  } catch (error) {
    console.error("Update Teacher Error:", error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ======================================
// Delete Teacher
// ======================================
const deleteTeacher = async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id);

    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: "Teacher not found.",
      });
    }

    await User.findByIdAndDelete(teacher.user);
    await Teacher.findByIdAndDelete(teacher._id);

    res.status(200).json({
      success: true,
      message: "Teacher deleted successfully.",
    });
  } catch (error) {
    console.error("Delete Teacher Error:", error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  createTeacher,
  getAllTeachers,
  getTeacherById,
  updateTeacher,
  deleteTeacher,
};
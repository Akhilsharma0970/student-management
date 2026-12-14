const User = require("../../models/User");
const Student = require("../../models/Student");

// ======================================
// Create Student
// ======================================
const createStudent = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      rollNumber,
      admissionNumber,
      course,
      department,
      semester,
      section,
      gender,
      dateOfBirth,
      phone,
      address,
      guardianName,
      guardianPhone,
      profileImage,
    } = req.body;

    // ==========================
    // Validation
    // ==========================
    if (
      !name ||
      !email ||
      !password ||
      !rollNumber ||
      !course ||
      !department ||
      !semester ||
      !gender ||
      !dateOfBirth ||
      !phone ||
      !address ||
      !guardianName ||
      !guardianPhone
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    // ==========================
    // Check Existing Email
    // ==========================
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists.",
      });
    }

    // ==========================
    // Check Existing Roll Number
    // ==========================
    const existingStudent = await Student.findOne({ rollNumber });

    if (existingStudent) {
      return res.status(400).json({
        success: false,
        message: "Roll Number already exists.",
      });
    }

    // ==========================
    // Create User
    // ==========================
    const user = await User.create({
      name,
      email,
      password,
      role: "student",
    });

    // ==========================
    // Create Student
    // ==========================
    const student = await Student.create({
      user: user._id,
      rollNumber,
      admissionNumber,
      course,
      department,
      semester,
      section,
      gender,
      dateOfBirth,
      phone,
      address,
      guardianName,
      guardianPhone,
      profileImage,
    });

    const populatedStudent = await Student.findById(student._id).populate(
      "user",
      "name email role"
    );

    res.status(201).json({
      success: true,
      message: "Student created successfully.",
      student: populatedStudent,
    });
  } catch (error) {
  console.error(error);

  res.status(500).json({
    success: false,
    message: error.message,
  });
}
};

// ======================================
// Get All Students
// ======================================
const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find()
      .populate("user", "name email role")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: students.length,
      students,
    });
  } catch (error) {
    console.error("Get Students Error:", error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ======================================
// Get Student By ID
// ======================================
const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate(
      "user",
      "name email role"
    );

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found.",
      });
    }

    res.status(200).json({
      success: true,
      student,
    });
  } catch (error) {
    console.error("Get Student Error:", error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ======================================
// Update Student
// ======================================
const updateStudent = async (req, res) => {
  try {
    const {
      name,
      email,
      rollNumber,
      admissionNumber,
      course,
      department,
      semester,
      section,
      gender,
      dateOfBirth,
      phone,
      address,
      guardianName,
      guardianPhone,
      profileImage,
      status,
    } = req.body;

    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found.",
      });
    }

    const user = await User.findById(student.user);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    // ==========================
    // Duplicate Email Check
    // ==========================
    if (email && email !== user.email) {
      const emailExists = await User.findOne({ email });

      if (emailExists) {
        return res.status(400).json({
          success: false,
          message: "Email already exists.",
        });
      }

      user.email = email;
    }

    // ==========================
    // Duplicate Roll Check
    // ==========================
    if (rollNumber && rollNumber !== student.rollNumber) {
      const rollExists = await Student.findOne({
        rollNumber,
        _id: { $ne: student._id },
      });

      if (rollExists) {
        return res.status(400).json({
          success: false,
          message: "Roll Number already exists.",
        });
      }

      student.rollNumber = rollNumber;
    }

    // ==========================
    // Update User
    // ==========================
    if (name) user.name = name;

    await user.save();

    // ==========================
    // Update Student
    // ==========================
    if (admissionNumber !== undefined)
      student.admissionNumber = admissionNumber;

    if (course) student.course = course;

    if (department) student.department = department;

    if (semester) student.semester = semester;

    if (section !== undefined) student.section = section;

    if (gender) student.gender = gender;

    if (dateOfBirth) student.dateOfBirth = dateOfBirth;

    if (phone) student.phone = phone;

    if (address) student.address = address;

    if (guardianName) student.guardianName = guardianName;

    if (guardianPhone) student.guardianPhone = guardianPhone;

    if (profileImage !== undefined)
      student.profileImage = profileImage;

    if (status) student.status = status;

    await student.save();

    const updatedStudent = await Student.findById(student._id).populate(
      "user",
      "name email role"
    );

    res.status(200).json({
      success: true,
      message: "Student updated successfully.",
      student: updatedStudent,
    });
  } catch (error) {
    console.error("Update Student Error:", error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// ======================================
// Delete Student
// ======================================
const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found.",
      });
    }

    await User.findByIdAndDelete(student.user);
    await Student.findByIdAndDelete(student._id);

    res.status(200).json({
      success: true,
      message: "Student deleted successfully.",
    });
  } catch (error) {
    console.error("Delete Student Error:", error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};
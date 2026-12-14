import { BrowserRouter, Routes, Route } from "react-router-dom";

// ================= AUTH =================
import Login from "./pages/auth/Login";

// ================= LAYOUTS =================
import AdminLayout from "./layouts/AdminLayout";

// ================= ADMIN =================
import AdminDashboard from "./pages/admin/Dashboard";
import Students from "./pages/admin/Students";
import Teacher from "./pages/admin/Teacher";
import TeacherAttendance from "./pages/admin/TeacherAttendance";
import StudentMarks from "./pages/admin/StudentMarks";

// ================= TEACHER =================
import TeacherDashboard from "./pages/teacher/Dashboard";
import TeacherProfile from "./pages/teacher/Profile";
import TeacherStudents from "./pages/teacher/Students";
import TeacherAttendancePage from "./pages/teacher/Attendance";
import TeacherMarks from "./pages/teacher/Marks";

// ================= STUDENT =================
import StudentDashboard from "./pages/student/Dashboard";
import StudentProfile from "./pages/student/Profile";
import StudentAttendance from "./pages/student/Attendance";
import StudentMarksPage from "./pages/student/Marks";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= LOGIN ================= */}

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        {/* ================= ADMIN ================= */}

        <Route
          path="/admin"
          element={<AdminLayout />}
        >

          <Route
            path="dashboard"
            element={<AdminDashboard />}
          />

          <Route
            path="students"
            element={<Students />}
          />

          <Route
            path="teachers"
            element={<Teacher />}
          />

          <Route
            path="teacher-attendance"
            element={<TeacherAttendance />}
          />

          <Route
            path="student-marks"
            element={<StudentMarks />}
          />

        </Route>

        {/* ================= TEACHER ================= */}

        <Route
          path="/teacher/dashboard"
          element={<TeacherDashboard />}
        />

        <Route
          path="/teacher/profile"
          element={<TeacherProfile />}
        />

        <Route
          path="/teacher/students"
          element={<TeacherStudents />}
        />

        <Route
          path="/teacher/attendance"
          element={<TeacherAttendancePage />}
        />

        <Route
          path="/teacher/marks"
          element={<TeacherMarks />}
        />

        {/* ================= STUDENT ================= */}

        <Route
          path="/student/dashboard"
          element={<StudentDashboard />}
        />

        <Route
          path="/student/profile"
          element={<StudentProfile />}
        />

        <Route
          path="/student/attendance"
          element={<StudentAttendance />}
        />

        <Route
          path="/student/marks"
          element={<StudentMarksPage />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
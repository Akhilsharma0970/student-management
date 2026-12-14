import { Link } from "react-router-dom";

const TeacherLayout = ({ children }) => {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <div
        style={{
          width: "250px",
          background: "#1f2937",
          color: "#fff",
          padding: "20px",
        }}
      >
        <h2 style={{ marginBottom: "30px" }}>
          Teacher Panel
        </h2>

        <ul style={{ listStyle: "none", padding: 0 }}>
          <li style={{ marginBottom: "15px" }}>
            <Link
              to="/teacher/dashboard"
              style={{ color: "#fff", textDecoration: "none" }}
            >
              Dashboard
            </Link>
          </li>

          <li style={{ marginBottom: "15px" }}>
            <Link
              to="/teacher/profile"
              style={{ color: "#fff", textDecoration: "none" }}
            >
              My Profile
            </Link>
          </li>

          <li style={{ marginBottom: "15px" }}>
            <Link
              to="/teacher/students"
              style={{ color: "#fff", textDecoration: "none" }}
            >
              Students
            </Link>
          </li>

          <li style={{ marginBottom: "15px" }}>
            <Link
              to="/teacher/attendance"
              style={{ color: "#fff", textDecoration: "none" }}
            >
              Attendance
            </Link>
          </li>

          <li style={{ marginBottom: "15px" }}>
            <Link
              to="/teacher/marks"
              style={{ color: "#fff", textDecoration: "none" }}
            >
              Marks
            </Link>
          </li>

          <li style={{ marginTop: "40px" }}>
            <button
              onClick={() => {
                localStorage.clear();
                window.location.href = "/login";
              }}
              style={{
                width: "100%",
                padding: "10px",
                border: "none",
                cursor: "pointer",
                background: "#ef4444",
                color: "#fff",
                borderRadius: "5px",
              }}
            >
              Logout
            </button>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div
        style={{
          flex: 1,
          padding: "30px",
          background: "#f8fafc",
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default TeacherLayout;
import { Link, Outlet, useNavigate } from "react-router-dom";
import "./StudentLayout.css";

function StudentLayout({ children }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="student-layout">
      {/* Sidebar */}
      <aside className="student-sidebar">
        <div className="student-logo">
          <h2>🎓 Student Panel</h2>
        </div>

        <nav className="student-nav">
          <Link to="/student/dashboard">
            🏠 Dashboard
          </Link>

          <Link to="/student/profile">
            👤 My Profile
          </Link>

          <Link to="/student/attendance">
            📅 Attendance
          </Link>

          <Link to="/student/marks">
            📝 Marks
          </Link>
        </nav>

        <button
          className="logout-btn"
          onClick={logout}
        >
          🚪 Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="student-content">
        {children || <Outlet />}
      </main>
    </div>
  );
}

export default StudentLayout;
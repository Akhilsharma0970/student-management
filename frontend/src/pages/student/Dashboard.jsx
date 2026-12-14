import { useEffect, useState } from "react";
import api from "../../services/api";
import StudentLayout from "../../layouts/StudentLayout";

function Dashboard() {
  const [dashboard, setDashboard] = useState({
    attendancePercentage: 0,
    totalAttendance: 0,
    obtainedMarks: 0,
    totalMarks: 0,
    course: "",
    department: "",
    semester: "",
    section: "",
    status: "",
  });

  const [student, setStudent] = useState({});
  const [loading, setLoading] = useState(true);

  const fetchDashboard = async () => {
    try {
      const res = await api.get("/student/dashboard");

      if (res.data.success) {
        setDashboard(res.data.dashboard);
        setStudent(res.data.student);
      }
    } catch (error) {
      console.log(error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <StudentLayout>
        <div style={{ padding: "30px" }}>
          <h2>Loading Dashboard...</h2>
        </div>
      </StudentLayout>
    );
  }

  return (
    <StudentLayout>
      <div style={{ padding: "30px" }}>
        <h1>Student Dashboard</h1>

        <h3 style={{ marginTop: "15px" }}>
          Welcome, {student?.user?.name}
        </h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))",
            gap: "20px",
            marginTop: "30px",
          }}
        >
          <div
            style={{
              background: "#0d6efd",
              color: "#fff",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <h3>Attendance</h3>
            <h1>{dashboard.attendancePercentage}%</h1>
            <p>Total Classes : {dashboard.totalAttendance}</p>
          </div>

          <div
            style={{
              background: "#198754",
              color: "#fff",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <h3>Marks</h3>
            <h1>
              {dashboard.obtainedMarks} / {dashboard.totalMarks}
            </h1>
          </div>

          <div
            style={{
              background: "#ffc107",
              color: "#000",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <h3>Course</h3>
            <h2>{dashboard.course}</h2>
          </div>

          <div
            style={{
              background: "#6f42c1",
              color: "#fff",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <h3>Department</h3>
            <h2>{dashboard.department}</h2>
          </div>

          <div
            style={{
              background: "#20c997",
              color: "#fff",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <h3>Semester</h3>
            <h2>{dashboard.semester}</h2>
          </div>

          <div
            style={{
              background: "#fd7e14",
              color: "#fff",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <h3>Section</h3>
            <h2>{dashboard.section}</h2>
          </div>

          <div
            style={{
              background:
                dashboard.status === "Active" ? "#198754" : "#dc3545",
              color: "#fff",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <h3>Status</h3>
            <h2>{dashboard.status}</h2>
          </div>
        </div>
      </div>
    </StudentLayout>
  );
}

export default Dashboard;
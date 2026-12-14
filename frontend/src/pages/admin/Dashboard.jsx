import { useEffect, useState } from "react";
import DashboardCard from "../../components/common/DashboardCard";
import api from "../../services/api";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalTeachers: 0,
    totalAttendance: 0,
    totalMarks: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get("/admin/dashboard");

        setStats({
          totalStudents: res.data.dashboard.totalStudents,
          totalTeachers: res.data.dashboard.totalTeachers,
          totalAttendance: res.data.dashboard.totalAttendance,
          totalMarks: res.data.dashboard.totalMarks,
        });
      } catch (error) {
        console.log(
          "Dashboard Error:",
          error.response?.data || error.message
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return <h2>Loading Dashboard...</h2>;
  }

  return (
    <div>
      <h1>Admin Dashboard</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        <DashboardCard
          title="Students"
          value={stats.totalStudents}
        />

        <DashboardCard
          title="Teachers"
          value={stats.totalTeachers}
        />

        <DashboardCard
          title="Attendance"
          value={stats.totalAttendance}
        />

        <DashboardCard
          title="Marks"
          value={stats.totalMarks}
        />
      </div>
    </div>
  );
};

export default Dashboard;
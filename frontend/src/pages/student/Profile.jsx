import { useEffect, useState } from "react";
import api from "../../services/api";
import StudentLayout from "../../layouts/StudentLayout";

function Profile() {
  const [student, setStudent] = useState({});
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      const res = await api.get("/student/profile");

      if (res.data.success) {
        setStudent(res.data.student);
      }
    } catch (error) {
      console.log(error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <StudentLayout>
        <div style={{ padding: "30px" }}>
          <h2>Loading...</h2>
        </div>
      </StudentLayout>
    );
  }

  return (
    <StudentLayout>
      <div style={{ padding: "30px" }}>
        <h1>My Profile</h1>

        <table
          style={{
            width: "100%",
            marginTop: "20px",
            borderCollapse: "collapse",
            background: "#fff",
          }}
          border="1"
          cellPadding="12"
        >
          <tbody>
            <tr>
              <td><b>Name</b></td>
              <td>{student.user?.name}</td>
            </tr>

            <tr>
              <td><b>Email</b></td>
              <td>{student.user?.email}</td>
            </tr>

            <tr>
              <td><b>Roll Number</b></td>
              <td>{student.rollNumber}</td>
            </tr>

            <tr>
              <td><b>Course</b></td>
              <td>{student.course}</td>
            </tr>

            <tr>
              <td><b>Department</b></td>
              <td>{student.department}</td>
            </tr>

            <tr>
              <td><b>Semester</b></td>
              <td>{student.semester}</td>
            </tr>

            <tr>
              <td><b>Section</b></td>
              <td>{student.section}</td>
            </tr>

            <tr>
              <td><b>Status</b></td>
              <td>{student.status}</td>
            </tr>

            <tr>
              <td><b>Phone</b></td>
              <td>{student.phone || "-"}</td>
            </tr>

            <tr>
              <td><b>Address</b></td>
              <td>{student.address || "-"}</td>
            </tr>

            <tr>
              <td><b>Guardian Name</b></td>
              <td>{student.guardianName || "-"}</td>
            </tr>

            <tr>
              <td><b>Guardian Phone</b></td>
              <td>{student.guardianPhone || "-"}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </StudentLayout>
  );
}

export default Profile;
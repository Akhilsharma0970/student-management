import { useEffect, useState } from "react";
import api from "../../services/api";
import TeacherLayout from "../../layouts/TeacherLayout";

function Profile() {
  const [teacher, setTeacher] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      const res = await api.get("/teacher/profile");
      setTeacher(res.data.teacher);
    } catch (err) {
      console.log(err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <TeacherLayout>
        <h2>Loading...</h2>
      </TeacherLayout>
    );
  }

  return (
    <TeacherLayout>
      <div
        style={{
          background: "#fff",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 2px 10px rgba(0,0,0,.1)",
        }}
      >
        <h1>My Profile</h1>

        <hr />

        <table
          style={{
            width: "100%",
            marginTop: "20px",
            borderCollapse: "collapse",
          }}
        >
          <tbody>
            <tr>
              <td><strong>Name</strong></td>
              <td>{teacher.user?.name}</td>
            </tr>

            <tr>
              <td><strong>Email</strong></td>
              <td>{teacher.user?.email}</td>
            </tr>

            <tr>
              <td><strong>Employee ID</strong></td>
              <td>{teacher.employeeId}</td>
            </tr>

            <tr>
              <td><strong>Department</strong></td>
              <td>{teacher.department}</td>
            </tr>

            <tr>
              <td><strong>Designation</strong></td>
              <td>{teacher.designation}</td>
            </tr>

            <tr>
              <td><strong>Qualification</strong></td>
              <td>{teacher.qualification}</td>
            </tr>

            <tr>
              <td><strong>Experience</strong></td>
              <td>{teacher.experience} Years</td>
            </tr>

            <tr>
              <td><strong>Phone</strong></td>
              <td>{teacher.phone}</td>
            </tr>

            <tr>
              <td><strong>Gender</strong></td>
              <td>{teacher.gender}</td>
            </tr>

            <tr>
              <td><strong>Address</strong></td>
              <td>{teacher.address}</td>
            </tr>

            <tr>
              <td><strong>Salary</strong></td>
              <td>₹{teacher.salary}</td>
            </tr>

            <tr>
              <td><strong>Joining Date</strong></td>
              <td>
                {teacher.joiningDate
                  ? new Date(teacher.joiningDate).toLocaleDateString()
                  : "N/A"}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </TeacherLayout>
  );
}

export default Profile;
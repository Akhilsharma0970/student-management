import { useEffect, useState } from "react";
import api from "../../services/api";
import TeacherLayout from "../../layouts/TeacherLayout";

function Dashboard() {
  const [teacher, setTeacher] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDashboard = async () => {
    try {
      // Teacher Profile
      const profileRes = await api.get("/teacher/profile");
      setTeacher(profileRes.data.teacher);

      // Teacher Students
      const studentRes = await api.get("/teacher/students");
      setStudents(studentRes.data.students || []);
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
      <TeacherLayout>
        <h2>Loading Dashboard...</h2>
      </TeacherLayout>
    );
  }

  return (
    <TeacherLayout>
      <div
        style={{
          background: "#f4f6f9",
          minHeight: "100vh",
          padding: "30px",
        }}
      >
        <h1>Teacher Dashboard</h1>

        {/* Welcome Card */}
        <div
          style={{
            background: "#0d6efd",
            color: "#fff",
            padding: "25px",
            borderRadius: "10px",
            marginBottom: "25px",
          }}
        >
          <h2>Welcome, {teacher?.user?.name}</h2>

          <p>{teacher?.department} Department</p>

          <p>
            Class :
            {" "}
            {teacher?.assignedCourse} -
            Semester {teacher?.assignedSemester} -
            Section {teacher?.assignedSection}
          </p>
        </div>

        {/* Statistics */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
            marginBottom: "30px",
          }}
        >
          <div
            style={{
              flex: 1,
              minWidth: "220px",
              background: "#198754",
              color: "#fff",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <h3>Total Students</h3>

            <h1>{students.length}</h1>
          </div>

          <div
            style={{
              flex: 1,
              minWidth: "220px",
              background: "#fd7e14",
              color: "#fff",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <h3>Department</h3>

            <h2>{teacher?.department}</h2>
          </div>

          <div
            style={{
              flex: 1,
              minWidth: "220px",
              background: "#6f42c1",
              color: "#fff",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <h3>Experience</h3>

            <h2>{teacher?.experience} Years</h2>
          </div>
        </div>

        {/* Teacher Details */}
        <div
          style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "10px",
            boxShadow: "0 2px 10px rgba(0,0,0,.1)",
            marginBottom: "25px",
          }}
        >
          <h2>Teacher Information</h2>

          <hr />

          <p><strong>Name:</strong> {teacher?.user?.name}</p>

          <p><strong>Email:</strong> {teacher?.user?.email}</p>

          <p><strong>Employee ID:</strong> {teacher?.employeeId}</p>

          <p><strong>Department:</strong> {teacher?.department}</p>

          <p><strong>Designation:</strong> {teacher?.designation}</p>

          <p><strong>Qualification:</strong> {teacher?.qualification}</p>

          <p><strong>Experience:</strong> {teacher?.experience} Years</p>

          <p><strong>Phone:</strong> {teacher?.phone}</p>

          <p><strong>Assigned Course:</strong> {teacher?.assignedCourse}</p>

          <p><strong>Semester:</strong> {teacher?.assignedSemester}</p>

          <p><strong>Section:</strong> {teacher?.assignedSection}</p>
        </div>

        {/* Assigned Students */}
        <div
          style={{
            background: "#fff",
            padding: "25px",
            borderRadius: "10px",
            boxShadow: "0 2px 10px rgba(0,0,0,.1)",
          }}
        >
          <h2>Assigned Students</h2>

          <hr />

          {students.length === 0 ? (
            <p>No students assigned.</p>
          ) : (
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
              }}
            >
              <thead>
                <tr
                  style={{
                    background: "#0d6efd",
                    color: "#fff",
                  }}
                >
                  <th style={{ padding: "10px" }}>#</th>
                  <th>Name</th>
                  <th>Roll No</th>
                  <th>Course</th>
                  <th>Semester</th>
                  <th>Section</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student, index) => (
                  <tr
                    key={student._id}
                    style={{
                      textAlign: "center",
                      borderBottom: "1px solid #ddd",
                    }}
                  >
                    <td style={{ padding: "10px" }}>
                      {index + 1}
                    </td>

                    <td>{student.user?.name}</td>

                    <td>{student.rollNumber}</td>

                    <td>{student.course}</td>

                    <td>{student.semester}</td>

                    <td>{student.section}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </TeacherLayout>
  );
}

export default Dashboard;
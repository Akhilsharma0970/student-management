import React from "react";
import { Table, Button, Badge, Image } from "react-bootstrap";
import {
  FaEye,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

const StudentTable = ({
  students = [],
  onView,
  onEdit,
  onDelete,
}) => {
  return (
    <Table
      striped
      bordered
      hover
      responsive
      className="align-middle shadow-sm"
    >
      <thead className="table-dark">
        <tr>
          <th>#</th>
          <th>Photo</th>
          <th>Name</th>
          <th>Roll No.</th>
          <th>Course</th>
          <th>Department</th>
          <th>Semester</th>
          <th>Status</th>
          <th width="220">Action</th>
        </tr>
      </thead>

      <tbody>
        {students.length === 0 ? (
          <tr>
            <td
              colSpan="9"
              className="text-center text-muted py-4"
            >
              No Students Found
            </td>
          </tr>
        ) : (
          students.map((student, index) => (
            <tr key={student._id}>
              <td>{index + 1}</td>

              <td>
                <Image
                  src={
                    student.profileImage ||
                    "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  }
                  roundedCircle
                  width={50}
                  height={50}
                />
              </td>

              <td>{student.user?.name}</td>

              <td>{student.rollNumber}</td>

              <td>{student.course}</td>

              <td>{student.department}</td>

              <td>{student.semester}</td>

              <td>
                <Badge
                  bg={
                    student.status === "Inactive"
                      ? "danger"
                      : "success"
                  }
                >
                  {student.status || "Active"}
                </Badge>
              </td>

              <td>

                <Button
                  variant="info"
                  size="sm"
                  className="me-2"
                  onClick={() => onView(student)}
                >
                  <FaEye />
                </Button>

                <Button
                  variant="warning"
                  size="sm"
                  className="me-2"
                  onClick={() => onEdit(student)}
                >
                  <FaEdit />
                </Button>

                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => onDelete(student)}
                >
                  <FaTrash />
                </Button>

              </td>
            </tr>
          ))
        )}
      </tbody>
    </Table>
  );
};

export default StudentTable;
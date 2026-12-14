import React from "react";
import { Table, Button, Badge, Image } from "react-bootstrap";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

const TeacherTable = ({
  teachers = [],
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
          <th>Employee ID</th>
          <th>Department</th>
          <th>Subject</th>
          <th>Experience</th>
          <th>Status</th>
          <th width="220">Action</th>
        </tr>
      </thead>

      <tbody>
        {teachers.length === 0 ? (
          <tr>
            <td colSpan="9" className="text-center py-4">
              No Teachers Found
            </td>
          </tr>
        ) : (
          teachers.map((teacher, index) => (
            <tr key={teacher._id}>
              <td>{index + 1}</td>

              <td>
                <Image
                  src={
                    teacher.profileImage ||
                    "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  }
                  roundedCircle
                  width={50}
                  height={50}
                />
              </td>

              <td>{teacher.user?.name}</td>

              <td>{teacher.employeeId}</td>

              <td>{teacher.department}</td>

              <td>{teacher.subject}</td>

              <td>{teacher.experience} Years</td>

              <td>
                <Badge
                  bg={
                    teacher.status === "Inactive"
                      ? "danger"
                      : "success"
                  }
                >
                  {teacher.status || "Active"}
                </Badge>
              </td>

              <td>

                <Button
                  variant="info"
                  size="sm"
                  className="me-2"
                  onClick={() => onView(teacher)}
                >
                  <FaEye />
                </Button>

                <Button
                  variant="warning"
                  size="sm"
                  className="me-2"
                  onClick={() => onEdit(teacher)}
                >
                  <FaEdit />
                </Button>

                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => onDelete(teacher)}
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

export default TeacherTable;
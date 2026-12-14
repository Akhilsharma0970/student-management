import { useEffect, useState } from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";

const TeacherForm = ({
  show,
  handleClose,
  handleSubmit,
  teacher = null,
  loading = false,
}) => {
  const initialState = {
    name: "",
    email: "",
    password: "",
    employeeId: "",
    qualification: "",
    experience: "",
    department: "",
    subject: "",
    gender: "",
    dateOfBirth: "",
    phone: "",
    address: "",
    profileImage: "",
    status: "Active",
  };

  const [formData, setFormData] = useState(initialState);

  useEffect(() => {
    if (teacher) {
      setFormData({
        name: teacher.user?.name || "",
        email: teacher.user?.email || "",
        password: "",
        employeeId: teacher.employeeId || "",
        qualification: teacher.qualification || "",
        experience: teacher.experience || "",
        department: teacher.department || "",
        subject: teacher.subject || "",
        gender: teacher.gender || "",
        dateOfBirth: teacher.dateOfBirth
          ? teacher.dateOfBirth.slice(0, 10)
          : "",
        phone: teacher.phone || "",
        address: teacher.address || "",
        profileImage: teacher.profileImage || "",
        status: teacher.status || "Active",
      });
    } else {
      setFormData(initialState);
    }
  }, [teacher, show]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = (e) => {
    e.preventDefault();
    handleSubmit(formData);
  };

  return (
    <Modal show={show} onHide={handleClose} size="xl" centered>
      <Form onSubmit={submitHandler}>
        <Modal.Header closeButton>
          <Modal.Title>
            {teacher ? "Update Teacher" : "Add Teacher"}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Row>

            <Col md={6} className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </Col>

            <Col md={6} className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </Col>

            {!teacher && (
              <Col md={6} className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </Col>
            )}

            <Col md={6} className="mb-3">
              <Form.Label>Employee ID</Form.Label>
              <Form.Control
                name="employeeId"
                value={formData.employeeId}
                onChange={handleChange}
                required
              />
            </Col>

            <Col md={6} className="mb-3">
              <Form.Label>Qualification</Form.Label>
              <Form.Control
                name="qualification"
                value={formData.qualification}
                onChange={handleChange}
                required
              />
            </Col>

            <Col md={6} className="mb-3">
              <Form.Label>Experience (Years)</Form.Label>
              <Form.Control
                type="number"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                required
              />
            </Col>

            <Col md={6} className="mb-3">
              <Form.Label>Department</Form.Label>
              <Form.Control
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
              />
            </Col>

            <Col md={6} className="mb-3">
              <Form.Label>Subject</Form.Label>
              <Form.Control
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </Col>

            <Col md={6} className="mb-3">
              <Form.Label>Gender</Form.Label>
              <Form.Select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select Gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </Form.Select>
            </Col>

            <Col md={6} className="mb-3">
              <Form.Label>Date of Birth</Form.Label>
              <Form.Control
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                required
              />
            </Col>

            <Col md={6} className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </Col>

            <Col md={6} className="mb-3">
              <Form.Label>Profile Image URL</Form.Label>
              <Form.Control
                name="profileImage"
                value={formData.profileImage}
                onChange={handleChange}
              />
            </Col>

            <Col md={12} className="mb-3">
              <Form.Label>Address</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </Col>

            {teacher && (
              <Col md={6} className="mb-3">
                <Form.Label>Status</Form.Label>
                <Form.Select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </Form.Select>
              </Col>
            )}

          </Row>
        </Modal.Body>

        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={handleClose}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            variant="primary"
            disabled={loading}
          >
            {loading
              ? "Saving..."
              : teacher
              ? "Update Teacher"
              : "Add Teacher"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default TeacherForm;
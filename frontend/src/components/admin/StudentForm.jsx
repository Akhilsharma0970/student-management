import { useState, useEffect } from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";

const StudentForm = ({
  show,
  handleClose,
  handleSubmit,
  initialData = null,
  loading = false,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    rollNumber: "",
    admissionNumber: "",
    course: "",
    department: "",
    semester: "",
    section: "",
    gender: "",
    dateOfBirth: "",
    phone: "",
    address: "",
    guardianName: "",
    guardianPhone: "",
    profileImage: "",
    status: "Active",
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.user?.name || "",
        email: initialData.user?.email || "",
        password: "",
        rollNumber: initialData.rollNumber || "",
        admissionNumber: initialData.admissionNumber || "",
        course: initialData.course || "",
        department: initialData.department || "",
        semester: initialData.semester || "",
        section: initialData.section || "",
        gender: initialData.gender || "",
        dateOfBirth: initialData.dateOfBirth
          ? initialData.dateOfBirth.substring(0, 10)
          : "",
        phone: initialData.phone || "",
        address: initialData.address || "",
        guardianName: initialData.guardianName || "",
        guardianPhone: initialData.guardianPhone || "",
        profileImage: initialData.profileImage || "",
        status: initialData.status || "Active",
      });
    } else {
      setFormData({
        name: "",
        email: "",
        password: "",
        rollNumber: "",
        admissionNumber: "",
        course: "",
        department: "",
        semester: "",
        section: "",
        gender: "",
        dateOfBirth: "",
        phone: "",
        address: "",
        guardianName: "",
        guardianPhone: "",
        profileImage: "",
        status: "Active",
      });
    }
  }, [initialData, show]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const submitForm = (e) => {
    e.preventDefault();
    handleSubmit(formData);
  };

  return (
    <Modal show={show} onHide={handleClose} size="xl" centered>
      <Form onSubmit={submitForm}>
        <Modal.Header closeButton>
          <Modal.Title>
            {initialData ? "Update Student" : "Add Student"}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Row>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>

            {!initialData && (
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
            )}

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Roll Number</Form.Label>
                <Form.Control
                  name="rollNumber"
                  value={formData.rollNumber}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Admission Number</Form.Label>
                <Form.Control
                  name="admissionNumber"
                  value={formData.admissionNumber}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Course</Form.Label>
                <Form.Control
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Department</Form.Label>
                <Form.Control
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>

            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Semester</Form.Label>
                <Form.Control
                  type="number"
                  name="semester"
                  value={formData.semester}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>

            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Section</Form.Label>
                <Form.Control
                  name="section"
                  value={formData.section}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Gender</Form.Label>
                <Form.Select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Date of Birth</Form.Label>
                <Form.Control
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Phone</Form.Label>
                <Form.Control
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>

            <Col md={12}>
              <Form.Group className="mb-3">
                <Form.Label>Address</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={2}
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Guardian Name</Form.Label>
                <Form.Control
                  name="guardianName"
                  value={formData.guardianName}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Guardian Phone</Form.Label>
                <Form.Control
                  name="guardianPhone"
                  value={formData.guardianPhone}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Profile Image URL</Form.Label>
                <Form.Control
                  name="profileImage"
                  value={formData.profileImage}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            {initialData && (
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Status</Form.Label>
                  <Form.Select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            )}

          </Row>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>

          <Button type="submit" variant="primary" disabled={loading}>
            {loading
              ? "Saving..."
              : initialData
              ? "Update Student"
              : "Add Student"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default StudentForm;
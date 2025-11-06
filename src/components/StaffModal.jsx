import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";

const StaffModal = ({ show, handleClose, handleSave, staffData }) => {
  const [formData, setFormData] = useState({
    name: "",
    position: "",
    email: "",
  });

  useEffect(() => {
    if (staffData) {
      setFormData(staffData);
    } else {
      setFormData({ name: "", position: "", email: "" });
    }
  }, [staffData]);

  const handleSubmit = () => {
    const { name, position, email } = formData;
    if (!name.trim() || !position.trim() || !email.trim()) {
      alert("Please fill in all fields");
      return;
    }

    handleSave(formData);
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>{staffData ? "Edit Staff" : "Add Staff"}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter staff name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Position</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter position"
              value={formData.position}
              onChange={(e) =>
                setFormData({ ...formData, position: e.target.value })
              }
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleSubmit}>
          {staffData ? "Update Staff" : "Add Staff"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default StaffModal;

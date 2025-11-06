import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";

const UserModal = ({ show, handleClose, handleSave, userData }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
  });

  // Fill form if editing existing user
  useEffect(() => {
    if (userData) {
      setFormData({
        name: userData.name || "",
        email: userData.email || "",
        role: userData.role || "",
      });
    } else {
      setFormData({ name: "", email: "", role: "" });
    }
  }, [userData]);

  const handleSubmit = () => {
    const { name, email, role } = formData;

    if (!name.trim() || !email.trim() || !role.trim()) {
      alert("Please fill out all fields.");
      return;
    }

    handleSave(formData);
    handleClose();
    setFormData({ name: "", email: "", role: "" }); // Reset after save
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>{userData ? "Edit User" : "Add User"}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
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

          <Form.Group className="mb-3">
            <Form.Label>Role</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter role (e.g., Admin, User)"
              value={formData.role}
              onChange={(e) =>
                setFormData({ ...formData, role: e.target.value })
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
          {userData ? "Update User" : "Add User"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default UserModal;

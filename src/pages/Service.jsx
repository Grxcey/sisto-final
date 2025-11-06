import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button, Modal, Form } from "react-bootstrap";
import ServiceTable from "../components/ServiceTable";
import axios from "axios";

const Service = () => {
  const [show, setShow] = useState(false);
  const [listOfService, setListOfService] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  // Modal control
  const handleClose = () => {
    setShow(false);
    setFormData({ name: "", description: "" });
  };
  const handleShow = () => setShow(true);

  // Fetch all services
  const fetchServices = async () => {
    try {
      const response = await axios.get("http://localhost:3005/api/service");
      setListOfService(response.data);
    } catch (error) {
      console.error("Error fetching services:", error);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  // Add new service
  const handleAddService = async () => {
    if (!formData.name.trim()) {
      alert("Please enter a service name!");
      return;
    }

    try {
      await axios.post("http://localhost:3005/api/service", formData);
      handleClose();
      fetchServices(); // refresh table
    } catch (error) {
      console.error("Error adding service:", error);
      alert("Failed to add service");
    }
  };

  return (
    <div className="mx-3 my-3">
      {/* Breadcrumb */}
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Service</Breadcrumb.Item>
      </Breadcrumb>

      {/* Header */}
      <div className="mb-4 d-flex justify-content-between align-items-center">
        <h3>List of Services</h3>
        <Button variant="success" onClick={handleShow}>
          Add Service
        </Button>
      </div>

      {/* Table */}
      <ServiceTable data={listOfService} />

      {/* Modal for adding service */}
      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Add New Service</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Service Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter service name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Enter service details"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
              />
            </Form.Group>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleAddService}>
            Save Service
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Service;

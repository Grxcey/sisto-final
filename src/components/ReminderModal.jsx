import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";

const ReminderModal = ({ show, handleClose, onSave, reminder }) => {
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    time: "",
    notes: "",
  });

  // If editing, populate the form with reminder data
  useEffect(() => {
    if (reminder) {
      setFormData({
        title: reminder.title || "",
        date: reminder.date || "",
        time: reminder.time || "",
        notes: reminder.notes || "",
      });
    } else {
      setFormData({ title: "", date: "", time: "", notes: "" });
    }
  }, [reminder]);

  const handleSave = () => {
    const { title, date, time } = formData;
    if (!title.trim() || !date.trim() || !time.trim()) {
      alert("Please fill in the title, date, and time!");
      return;
    }

    onSave({ ...formData, id: reminder?.id || Date.now() });
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>{reminder ? "Edit Reminder" : "Add Reminder"}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Title</Form.Label>
            <Form.Control
              type="text"
              placeholder="Reminder title"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Date</Form.Label>
            <Form.Control
              type="date"
              value={formData.date}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value })
              }
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Time</Form.Label>
            <Form.Control
              type="time"
              value={formData.time}
              onChange={(e) =>
                setFormData({ ...formData, time: e.target.value })
              }
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Notes</Form.Label>
            <Form.Control
              as="textarea"
              placeholder="Optional notes"
              value={formData.notes}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
            />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleSave}>
          {reminder ? "Update Reminder" : "Save Reminder"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ReminderModal;

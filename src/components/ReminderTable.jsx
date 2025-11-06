import React from "react";
import Table from "react-bootstrap/Table";
import { Button } from "react-bootstrap";

const ReminderTable = ({ reminders, onEdit, onDelete }) => {
  return (
    <Table striped bordered hover style={{ width: "80%", textAlign: "center", margin: "0 auto" }}>
      <thead>
        <tr>
          <th>#</th>
          <th>Title</th>
          <th>Date</th>
          <th>Time</th>
          <th>Notes</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {reminders.length === 0 ? (
          <tr>
            <td colSpan="6">No reminders available</td>
          </tr>
        ) : (
          reminders.map((reminder, index) => (
            <tr key={reminder.id || index}>
              <td>{index + 1}</td>
              <td>{reminder.title}</td>
              <td>{reminder.date}</td>
              <td>{reminder.time}</td>
              <td>{reminder.notes}</td>
              <td>
                <Button
                  variant="warning"
                  size="sm"
                  className="me-2"
                  onClick={() => onEdit(reminder)}
                >
                  Edit
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => onDelete(reminder)}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </Table>
  );
};

export default ReminderTable;

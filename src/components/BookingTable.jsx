import React from "react";
import Table from "react-bootstrap/Table";
import { Button } from "react-bootstrap";

const BookingTable = ({ booking, onEdit, onDelete }) => {
  return (
    <Table striped bordered hover style={{ width: "80%", textAlign: "center" }}>
      <thead>
        <tr>
          <th>#</th>
          <th>Start Time</th>
          <th>End Time</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {booking.length === 0 ? (
          <tr>
            <td colSpan="5">No bookings available</td>
          </tr>
        ) : (
          booking.map((b, index) => (
            <tr key={b.id || index}>
              <td>{index + 1}</td>
              <td>{b.start_time}</td>
              <td>{b.end_time}</td>
              <td>{b.status}</td>
              <td>
                <Button
                  variant="warning"
                  size="sm"
                  onClick={() => onEdit(b)}
                  className="me-2"
                >
                  Edit
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => onDelete(b)}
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

export default BookingTable;

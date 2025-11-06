import React, { useState } from "react";
import { Button } from "react-bootstrap";
import BookingTable from "../components/BookingTable";
import BookingModal from "../components/BookingModal";

const Booking = () => {
  const [bookings, setBookings] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingBooking, setEditingBooking] = useState(null);

  const handleAdd = () => {
    setEditingBooking(null);
    setShowModal(true);
  };

  const handleEdit = (booking) => {
    setEditingBooking(booking);
    setShowModal(true);
  };

  const handleDelete = (booking) => {
    if (window.confirm("Are you sure you want to delete this booking?")) {
      setBookings(bookings.filter((b) => b !== booking));
    }
  };

  const handleSave = (formData) => {
    if (editingBooking) {
      setBookings(
        bookings.map((b) =>
          b === editingBooking ? { ...editingBooking, ...formData } : b
        )
      );
    } else {
      setBookings([...bookings, { ...formData, id: Date.now() }]);
    }
  };

  return (
    <div className="mx-3 my-3" style={{ textAlign: "center" }}>
      <h2>Bookings</h2>
      <Button variant="primary" className="mb-3" onClick={handleAdd}>
        Add Booking
      </Button>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <BookingTable
          booking={bookings}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      <BookingModal
        show={showModal}
        handleClose={() => setShowModal(false)}
        onSave={handleSave}
        booking={editingBooking}
      />
    </div>
  );
};

export default Booking;

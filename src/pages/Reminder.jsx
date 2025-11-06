import React, { useState } from "react";
import { Button } from "react-bootstrap";
import ReminderTable from "../components/ReminderTable";
import ReminderModal from "../components/ReminderModal";

const Reminder = () => {
  const [reminders, setReminders] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedReminder, setSelectedReminder] = useState(null);

  const handleAddReminder = () => {
    setSelectedReminder(null); // Clear selected for new reminder
    setShowModal(true);
  };

  const handleEditReminder = (reminder) => {
    setSelectedReminder(reminder);
    setShowModal(true);
  };

  const handleDeleteReminder = (id) => {
    if (window.confirm("Are you sure you want to delete this reminder?")) {
      setReminders(reminders.filter((r) => r.id !== id));
    }
  };

  const handleSaveReminder = (reminder) => {
    const existingIndex = reminders.findIndex((r) => r.id === reminder.id);

    if (existingIndex >= 0) {
      // Update existing reminder
      const updatedReminders = [...reminders];
      updatedReminders[existingIndex] = reminder;
      setReminders(updatedReminders);
    } else {
      // Add new reminder
      setReminders([...reminders, reminder]);
    }
  };

  return (
    <div className="mx-3 my-3">
      <h3>Reminders</h3>
      <Button variant="primary" onClick={handleAddReminder} className="mb-3">
        Add Reminder
      </Button>

      <ReminderTable
        reminders={reminders}
        onEdit={handleEditReminder}
        onDelete={handleDeleteReminder}
      />

      <ReminderModal
        show={showModal}
        handleClose={() => setShowModal(false)}
        onSave={handleSaveReminder}
        reminder={selectedReminder}
      />
    </div>
  );
};

export default Reminder;

import React, { useState } from "react";
import { Button } from "react-bootstrap";
import StaffTable from "../components/StaffTable";
import StaffModal from "../components/StaffModal";

const Staff = () => {
  const [staffList, setStaffList] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState(null);

  // Open modal for adding new staff
  const handleAddStaff = () => {
    setSelectedStaff(null);
    setShowModal(true);
  };

  // Open modal for editing existing staff
  const handleEditStaff = (staff, index) => {
    setSelectedStaff({ ...staff, index });
    setShowModal(true);
  };

  // Save staff (add or update)
  const handleSaveStaff = (staffData) => {
    if (selectedStaff) {
      // Update existing staff
      const updatedList = [...staffList];
      updatedList[selectedStaff.index] = staffData;
      setStaffList(updatedList);
    } else {
      // Add new staff
      setStaffList([...staffList, staffData]);
    }
  };

  // Delete staff
  const handleDeleteStaff = (index) => {
    if (window.confirm("Are you sure you want to delete this staff?")) {
      const updatedList = staffList.filter((_, i) => i !== index);
      setStaffList(updatedList);
    }
  };

  return (
    <div className="mx-3 my-3">
      <h2>Staff </h2>
      <Button variant="primary" onClick={handleAddStaff} className="mb-3">
        Add Staff
      </Button>

      <StaffTable
        staff={staffList}
        onEdit={handleEditStaff}
        onDelete={handleDeleteStaff}
      />

      <StaffModal
        show={showModal}
        handleClose={() => setShowModal(false)}
        handleSave={handleSaveStaff}
        staffData={selectedStaff}
      />
    </div>
  );
};

export default Staff;

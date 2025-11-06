import React, { useState } from "react";
import { Button } from "react-bootstrap";
import UserTable from "../components/UserTable";
import UserModal from "../components/UserModal";

const User = () => {
  const [users, setUsers] = useState([
    { id: 1, name: "John Doe", email: "john@example.com", role: "Admin" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", role: "User" },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  // Open modal for adding a new user
  const handleAddUser = () => {
    setEditingUser(null);
    setShowModal(true);
  };

  // Open modal for editing an existing user
  const handleEditUser = (user) => {
    setEditingUser(user);
    setShowModal(true);
  };

  // Delete a user
  const handleDeleteUser = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((user) => user.id !== id));
    }
  };

  // Save user (add or update)
  const handleSaveUser = (userData) => {
    if (editingUser) {
      // Update existing user
      setUsers(
        users.map((u) => (u.id === editingUser.id ? { ...u, ...userData } : u))
      );
    } else {
      // Add new user
      const newUser = { id: Date.now(), ...userData };
      setUsers([...users, newUser]);
    }
  };

  return (
    <div className="mx-3 my-3">
      <h2>User</h2>
      <Button variant="primary" className="mb-3" onClick={handleAddUser}>
        Add User
      </Button>

      <UserTable
        users={users}
        onEdit={handleEditUser}
        onDelete={handleDeleteUser}
      />

      <UserModal
        show={showModal}
        handleClose={() => setShowModal(false)}
        handleSave={handleSaveUser}
        userData={editingUser}
      />
    </div>
  );
};

export default User;

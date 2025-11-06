import React, { useState } from 'react';

const SignInTable = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [signInHistory, setSignInHistory] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple mock validation — replace with real authentication later
    const isValid = formData.email === 'admin' && formData.password === '';

    // Create a new sign-in record
    const newRecord = {
      id: signInHistory.length + 1,
      email: formData.email,
      time: new Date().toLocaleString(),
      status: isValid ? 'Success' : 'Failed',
    };

    // Add the new record to the history
    setSignInHistory([newRecord, ...signInHistory]);

    // Reset the form
    setFormData({ email: '', password: '' });
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: 'auto' }}>
      <h2 style={{ textAlign: 'center' }}>Sign In Portal</h2>

      {/* SIGN IN FORM */}
      <form
        onSubmit={handleSubmit}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          border: '1px solid #ccc',
          padding: '20px',
          borderRadius: '8px',
          marginBottom: '20px',
        }}
      >
        <label>
          Email:
          <input
            type="text"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', marginTop: '4px' }}
          />
        </label>

        <label>
          Password:
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', marginTop: '4px' }}
          />
        </label>

        <button
          type="submit"
          style={{
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            padding: '10px',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Sign In
        </button>
      </form>

      {/* SIGN IN HISTORY TABLE */}
      <h3>Sign In History</h3>
      {signInHistory.length > 0 ? (
        <table
          border="1"
          cellPadding="8"
          style={{ width: '100%', borderCollapse: 'collapse' }}
        >
          <thead style={{ backgroundColor: '#f0f0f0' }}>
            <tr>
              <th>ID</th>
              <th>Email</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {signInHistory.map((record) => (
              <tr key={record.id}>
                <td>{record.id}</td>
                <td>{record.email}</td>
                <td>{record.time}</td>
                <td
                  style={{
                    color: record.status === 'Success' ? 'green' : 'red',
                    fontWeight: 'bold',
                  }}
                >
                  {record.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p style={{ textAlign: 'center', color: '#666' }}>
          No sign-in attempts yet.
        </p>
      )}
    </div>
  );
};

export default SignInTable;

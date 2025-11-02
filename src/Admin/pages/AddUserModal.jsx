import React, { useState } from "react";

const AddUserModal = ({ close, setUsers }) => {
  const [form, setForm] = useState({ name: "", email: "", role: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    const newUser = await res.json();
    setUsers(prev => [...prev, newUser]);
    close();
  };

  return (
    <>
     <style>
        {
            `
            .user-container {
  width: 90%;
  margin: auto;
  margin-top: 40px;
  font-family: Arial, sans-serif;
}

.header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
}

.user-table {
  width: 100%;
  border-collapse: collapse;
  background: #fff;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
}

.user-table th, .user-table td {
  border: 1px solid #ddd;
  padding: 12px;
  text-align: left;
}

.user-table th {
  background: #f4f6f9;
}

.btn-primary, .btn-edit, .btn-delete, .btn-secondary {
  padding: 6px 12px;
  margin: 2px;
  border: none;
  cursor: pointer;
  border-radius: 4px;
}

.btn-primary { background: #007bff; color: #fff; }
.btn-edit { background: #ffc107; color: #fff; }
.btn-delete { background: #dc3545; color: #fff; }
.btn-secondary { background: #6c757d; color: #fff; }

.modal {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.6);
  display: flex; align-items: center; justify-content: center;
}

.modal-content {
  background: #fff;
  padding: 20px;
  width: 400px;
  border-radius: 6px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
}

.modal-content h3 {
  margin-bottom: 15px;
}

.modal-content form input,
.modal-content form select {
  width: 100%;
  padding: 10px;
  margin-bottom: 12px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
}
`
        }
    </style>
    <div className="modal">
      <div className="modal-content">
        <h3>Add User</h3>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
          <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} required>
            <option value="">Select Role</option>
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
            <option value="admin">Admin</option>
          </select>
          <div className="modal-actions">
            <button type="submit" className="btn-primary">Save</button>
            <button type="button" className="btn-secondary" onClick={close}>Cancel</button>
          </div>
        </form>
      </div>
    </div></>
  );
};

export default AddUserModal;

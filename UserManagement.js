// filepath: src/components/UserManagement.js
import React, { useState } from 'react';

const UserManagement = () => {
  const [users, setUsers] = useState([
    { id: 1, name: 'Colonel Sharma', username: 'c.sharma', role: 'Administrator', unit: 'HQ', status: 'Active', lastLogin: '2026-04-26 08:30' },
    { id: 2, name: 'Major Singh', username: 'm.singh', role: 'Store Manager', unit: 'Alpha Unit', status: 'Active', lastLogin: '2026-04-25 14:20' },
    { id: 3, name: 'Captain Kumar', username: 'k.kumar', role: 'Unit Officer', unit: 'Bravo Company', status: 'Active', lastLogin: '2026-04-26 09:15' },
    { id: 4, name: 'Lt. Verma', username: 'l.verma', role: 'Inventory Clerk', unit: 'Charlie Company', status: 'Active', lastLogin: '2026-04-24 11:45' },
    { id: 5, name: 'Subedar Patel', username: 's.patel', role: 'Kitchen Incharge', unit: 'Delta Company', status: 'Inactive', lastLogin: '2026-04-20 16:00' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [newUser, setNewUser] = useState({
    name: '', username: '', role: '', unit: '', status: 'Active'
  });

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddUser = () => {
    if (newUser.name && newUser.username && newUser.role) {
      const user = {
        ...newUser,
        id: users.length + 1,
        lastLogin: 'Never'
      };
      setUsers([...users, user]);
      setNewUser({ name: '', username: '', role: '', unit: '', status: 'Active' });
      setShowModal(false);
    }
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setNewUser(user);
    setShowModal(true);
  };

  const handleUpdateUser = () => {
    setUsers(users.map(u => u.id === editingUser.id ? { ...newUser, id: editingUser.id } : u));
    setEditingUser(null);
    setNewUser({ name: '', username: '', role: '', unit: '', status: 'Active' });
    setShowModal(false);
  };

  const handleDeleteUser = (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  const getStatusColor = (status) => {
    return status === 'Active' ? '#2e7d32' : '#c62828';
  };

  return (
    <div className="user-management">
      <div className="page-header">
        <h2>👥 User Management</h2>
        <button className="btn-primary" onClick={() => { setEditingUser(null); setNewUser({ name: '', username: '', role: '', unit: '', status: 'Active' }); setShowModal(true); }}>
          + Add New User
        </button>
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="🔍 Search users..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Username</th>
            <th>Role</th>
            <th>Unit</th>
            <th>Status</th>
            <th>Last Login</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td><strong>{user.name}</strong></td>
              <td>{user.username}</td>
              <td>{user.role}</td>
              <td>{user.unit}</td>
              <td>
                <span className="status-badge" style={{ backgroundColor: getStatusColor(user.status) }}>
                  {user.status}
                </span>
              </td>
              <td>{user.lastLogin}</td>
              <td>
                <button className="btn-icon" onClick={() => handleEditUser(user)}>✏️</button>
                <button className="btn-icon" onClick={() => handleDeleteUser(user.id)}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>{editingUser ? 'Edit User' : 'Add New User'}</h3>
              <button className="modal-close" onClick={() => { setShowModal(false); setEditingUser(null); }}>✖</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={newUser.name}
                  onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                  placeholder="Enter full name"
                />
              </div>
              <div className="form-group">
                <label>Username</label>
                <input
                  type="text"
                  value={newUser.username}
                  onChange={(e) => setNewUser({...newUser, username: e.target.value})}
                  placeholder="Enter username"
                />
              </div>
              <div className="form-group">
                <label>Role</label>
                <select value={newUser.role} onChange={(e) => setNewUser({...newUser, role: e.target.value})}>
                  <option value="">Select Role</option>
                  <option value="Administrator">Administrator</option>
                  <option value="Store Manager">Store Manager</option>
                  <option value="Unit Officer">Unit Officer</option>
                  <option value="Inventory Clerk">Inventory Clerk</option>
                  <option value="Kitchen Incharge">Kitchen Incharge</option>
                </select>
              </div>
              <div className="form-group">
                <label>Unit</label>
                <input
                  type="text"
                  value={newUser.unit}
                  onChange={(e) => setNewUser({...newUser, unit: e.target.value})}
                  placeholder="Enter unit"
                />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select value={newUser.status} onChange={(e) => setNewUser({...newUser, status: e.target.value})}>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => { setShowModal(false); setEditingUser(null); }}>Cancel</button>
              <button className="btn-primary" onClick={editingUser ? handleUpdateUser : handleAddUser}>
                {editingUser ? 'Update User' : 'Add User'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
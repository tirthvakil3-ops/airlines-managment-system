// filepath: src/components/SupplierManagement.js
import React, { useState } from 'react';

const SupplierManagement = () => {
  const [suppliers, setSuppliers] = useState([
    { id: 1, name: 'Agro Foods Ltd', contact: 'Mr. Ramesh Kumar', phone: '9876543210', email: 'contact@agrofoods.com', items: 'Rice, Wheat, Pulses', rating: 4.5, status: 'Active', lastOrder: '2026-04-20' },
    { id: 2, name: 'Daily Dairy Farms', contact: 'Ms. Priya Singh', phone: '9876543211', email: 'sales@dailydairy.com', items: 'Milk, Cheese, Butter', rating: 4.8, status: 'Active', lastOrder: '2026-04-25' },
    { id: 3, name: 'Fresh Vegetables Co', contact: 'Mr. Suresh Patel', phone: '9876543212', email: 'info@freshveg.com', items: 'Fresh Vegetables, Fruits', rating: 4.2, status: 'Active', lastOrder: '2026-04-24' },
    { id: 4, name: 'Premium Oils Inc', contact: 'Mr. Anil Sharma', phone: '9876543213', email: 'orders@premiumoils.com', items: 'Cooking Oil, Ghee', rating: 4.0, status: 'Active', lastOrder: '2026-04-18' },
    { id: 5, name: 'Spice Masters', contact: 'Ms. Kavita Reddy', phone: '9876543214', email: 'contact@spicemasters.com', items: 'Spices, Salt, Sugar', rating: 3.8, status: 'Inactive', lastOrder: '2026-03-15' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [newSupplier, setNewSupplier] = useState({
    name: '', contact: '', phone: '', email: '', items: '', rating: 4.0, status: 'Active'
  });
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSuppliers = suppliers.filter(supplier =>
    supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    supplier.items.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddSupplier = () => {
    if (newSupplier.name && newSupplier.contact && newSupplier.phone) {
      const supplier = {
        ...newSupplier,
        id: suppliers.length + 1,
        lastOrder: 'Never'
      };
      setSuppliers([...suppliers, supplier]);
      setNewSupplier({ name: '', contact: '', phone: '', email: '', items: '', rating: 4.0, status: 'Active' });
      setShowModal(false);
    }
  };

  const handleEditSupplier = (supplier) => {
    setEditingSupplier(supplier);
    setNewSupplier(supplier);
    setShowModal(true);
  };

  const handleUpdateSupplier = () => {
    setSuppliers(suppliers.map(s => s.id === editingSupplier.id ? { ...newSupplier, id: editingSupplier.id } : s));
    setEditingSupplier(null);
    setNewSupplier({ name: '', contact: '', phone: '', email: '', items: '', rating: 4.0, status: 'Active' });
    setShowModal(false);
  };

  const handleDeleteSupplier = (id) => {
    if (window.confirm('Are you sure you want to delete this supplier?')) {
      setSuppliers(suppliers.filter(s => s.id !== id));
    }
  };

  const getStatusColor = (status) => {
    return status === 'Active' ? '#2e7d32' : '#c62828';
  };

  const renderStars = (rating) => {
    return '⭐'.repeat(Math.floor(rating)) + (rating % 1 >= 0.5 ? '½' : '');
  };

  return (
    <div className="supplier-management">
      <div className="page-header">
        <h2>🚚 Supplier Management</h2>
        <button className="btn-primary" onClick={() => { setEditingSupplier(null); setNewSupplier({ name: '', contact: '', phone: '', email: '', items: '', rating: 4.0, status: 'Active' }); setShowModal(true); }}>
          + Add New Supplier
        </button>
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="🔍 Search suppliers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="supplier-grid">
        {filteredSuppliers.map(supplier => (
          <div key={supplier.id} className="supplier-card">
            <div className="supplier-header">
              <h3>{supplier.name}</h3>
              <span className="status-badge" style={{ backgroundColor: getStatusColor(supplier.status) }}>
                {supplier.status}
              </span>
            </div>
            <div className="supplier-details">
              <p><strong>👤 Contact:</strong> {supplier.contact}</p>
              <p><strong>📞 Phone:</strong> {supplier.phone}</p>
              <p><strong>📧 Email:</strong> {supplier.email}</p>
              <p><strong>📦 Items:</strong> {supplier.items}</p>
              <p><strong>⭐ Rating:</strong> {renderStars(supplier.rating)} ({supplier.rating})</p>
              <p><strong>📅 Last Order:</strong> {supplier.lastOrder}</p>
            </div>
            <div className="supplier-actions">
              <button className="btn-sm btn-secondary" onClick={() => handleEditSupplier(supplier)}>Edit</button>
              <button className="btn-sm btn-danger" onClick={() => handleDeleteSupplier(supplier.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>{editingSupplier ? 'Edit Supplier' : 'Add New Supplier'}</h3>
              <button className="modal-close" onClick={() => { setShowModal(false); setEditingSupplier(null); }}>✖</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Company Name</label>
                <input
                  type="text"
                  value={newSupplier.name}
                  onChange={(e) => setNewSupplier({...newSupplier, name: e.target.value})}
                  placeholder="Enter company name"
                />
              </div>
              <div className="form-group">
                <label>Contact Person</label>
                <input
                  type="text"
                  value={newSupplier.contact}
                  onChange={(e) => setNewSupplier({...newSupplier, contact: e.target.value})}
                  placeholder="Enter contact person"
                />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  value={newSupplier.phone}
                  onChange={(e) => setNewSupplier({...newSupplier, phone: e.target.value})}
                  placeholder="Enter phone number"
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={newSupplier.email}
                  onChange={(e) => setNewSupplier({...newSupplier, email: e.target.value})}
                  placeholder="Enter email"
                />
              </div>
              <div className="form-group">
                <label>Supply Items</label>
                <input
                  type="text"
                  value={newSupplier.items}
                  onChange={(e) => setNewSupplier({...newSupplier, items: e.target.value})}
                  placeholder="e.g., Rice, Wheat, Oil"
                />
              </div>
              <div className="form-group">
                <label>Rating</label>
                <input
                  type="number"
                  step="0.1"
                  max="5"
                  value={newSupplier.rating}
                  onChange={(e) => setNewSupplier({...newSupplier, rating: parseFloat(e.target.value)})}
                />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select value={newSupplier.status} onChange={(e) => setNewSupplier({...newSupplier, status: e.target.value})}>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => { setShowModal(false); setEditingSupplier(null); }}>Cancel</button>
              <button className="btn-primary" onClick={editingSupplier ? handleUpdateSupplier : handleAddSupplier}>
                {editingSupplier ? 'Update Supplier' : 'Add Supplier'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SupplierManagement;
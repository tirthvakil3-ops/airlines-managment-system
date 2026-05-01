// filepath: src/components/Inventory.js
import React, { useState } from 'react';

const Inventory = () => {
  const [items, setItems] = useState([
    { id: 1, name: 'Rice (Basmati)', category: 'Grains', quantity: 2500, unit: 'kg', minStock: 500, status: 'OK' },
    { id: 2, name: 'Wheat Flour', category: 'Grains', quantity: 1200, unit: 'kg', minStock: 300, status: 'OK' },
    { id: 3, name: 'Cooking Oil', category: 'Oils', quantity: 50, unit: 'L', minStock: 100, status: 'LOW' },
    { id: 4, name: 'Sugar', category: 'Spices', quantity: 800, unit: 'kg', minStock: 200, status: 'OK' },
    { id: 5, name: 'Salt', category: 'Spices', quantity: 300, unit: 'kg', minStock: 100, status: 'OK' },
    { id: 6, name: 'Tea Leaves', category: 'Beverages', quantity: 80, unit: 'kg', minStock: 50, status: 'OK' },
    { id: 7, name: 'Coffee Powder', category: 'Beverages', quantity: 30, unit: 'kg', minStock: 25, status: 'OK' },
    { id: 8, name: 'Dalda (Ghee)', category: 'Oils', quantity: 200, unit: 'kg', minStock: 100, status: 'OK' },
    { id: 9, name: 'Pulses (Dal)', category: 'Grains', quantity: 450, unit: 'kg', minStock: 200, status: 'OK' },
    { id: 10, name: 'Milk Powder', category: 'Dairy', quantity: 150, unit: 'kg', minStock: 100, status: 'OK' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newItem, setNewItem] = useState({ name: '', category: '', quantity: '', unit: '', minStock: '' });

  const filteredItems = items.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddItem = () => {
    if (newItem.name && newItem.category && newItem.quantity) {
      const item = {
        ...newItem,
        id: items.length + 1,
        quantity: parseFloat(newItem.quantity),
        minStock: parseFloat(newItem.minStock) || 100,
        status: parseFloat(newItem.quantity) < (parseFloat(newItem.minStock) || 100) ? 'LOW' : 'OK'
      };
      setItems([...items, item]);
      setNewItem({ name: '', category: '', quantity: '', unit: '', minStock: '' });
      setShowAddForm(false);
    }
  };

  const getStatusColor = (status) => {
    return status === 'LOW' ? '#c62828' : '#2e7d32';
  };

  return (
    <div className="inventory">
      <h2>📦 Inventory Management</h2>
      
      <div className="inventory-controls">
        <input 
          type="text" 
          placeholder="🔍 Search items..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <button className="btn-primary" onClick={() => setShowAddForm(!showAddForm)}>
          {showAddForm ? '✖ Cancel' : '+ Add Item'}
        </button>
      </div>

      {showAddForm && (
        <div className="add-form">
          <h3>Add New Item</h3>
          <div className="form-row">
            <input 
              type="text" 
              placeholder="Item Name" 
              value={newItem.name}
              onChange={(e) => setNewItem({...newItem, name: e.target.value})}
            />
            <input 
              type="text" 
              placeholder="Category" 
              value={newItem.category}
              onChange={(e) => setNewItem({...newItem, category: e.target.value})}
            />
            <input 
              type="number" 
              placeholder="Quantity" 
              value={newItem.quantity}
              onChange={(e) => setNewItem({...newItem, quantity: e.target.value})}
            />
            <input 
              type="text" 
              placeholder="Unit (kg/L)" 
              value={newItem.unit}
              onChange={(e) => setNewItem({...newItem, unit: e.target.value})}
            />
            <input 
              type="number" 
              placeholder="Min Stock" 
              value={newItem.minStock}
              onChange={(e) => setNewItem({...newItem, minStock: e.target.value})}
            />
            <button className="btn-success" onClick={handleAddItem}>Add</button>
          </div>
        </div>
      )}

      <table className="inventory-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Item Name</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Min Stock</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {filteredItems.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.category}</td>
              <td>{item.quantity} {item.unit}</td>
              <td>{item.minStock} {item.unit}</td>
              <td>
                <span className="status-badge" style={{ backgroundColor: getStatusColor(item.status) }}>
                  {item.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Inventory;
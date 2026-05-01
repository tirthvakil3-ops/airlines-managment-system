// filepath: src/components/Distribution.js
import React, { useState } from 'react';

const Distribution = () => {
  const [units, setUnits] = useState([
    { id: 1, name: 'Alpha Company', soldiers: 120, status: 'Delivered', date: '2026-04-25' },
    { id: 2, name: 'Bravo Company', soldiers: 95, status: 'Pending', date: '2026-04-26' },
    { id: 3, name: 'Charlie Company', soldiers: 110, status: 'In Transit', date: '2026-04-26' },
    { id: 4, name: 'Delta Company', soldiers: 85, status: 'Delivered', date: '2026-04-24' },
    { id: 5, name: 'Echo Company', soldiers: 100, status: 'Pending', date: '2026-04-26' },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newDist, setNewDist] = useState({ name: '', soldiers: '', status: 'Pending' });

  const handleAddDistribution = () => {
    if (newDist.name && newDist.soldiers) {
      const dist = {
        ...newDist,
        id: units.length + 1,
        date: new Date().toISOString().split('T')[0]
      };
      setUnits([...units, dist]);
      setNewDist({ name: '', soldiers: '', status: 'Pending' });
      setShowForm(false);
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Delivered': return '#2e7d32';
      case 'In Transit': return '#1565c0';
      case 'Pending': return '#f57c00';
      default: return '#757575';
    }
  };

  return (
    <div className="distribution">
      <h2>🍽️ Ration Distribution</h2>
      
      <div className="distribution-controls">
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? '✖ Cancel' : '+ New Distribution'}
        </button>
      </div>

      {showForm && (
        <div className="add-form">
          <h3>Create New Distribution</h3>
          <div className="form-row">
            <input 
              type="text" 
              placeholder="Unit Name" 
              value={newDist.name}
              onChange={(e) => setNewDist({...newDist, name: e.target.value})}
            />
            <input 
              type="number" 
              placeholder="No. of Soldiers" 
              value={newDist.soldiers}
              onChange={(e) => setNewDist({...newDist, soldiers: e.target.value})}
            />
            <select 
              value={newDist.status}
              onChange={(e) => setNewDist({...newDist, status: e.target.value})}
            >
              <option value="Pending">Pending</option>
              <option value="In Transit">In Transit</option>
              <option value="Delivered">Delivered</option>
            </select>
            <button className="btn-success" onClick={handleAddDistribution}>Create</button>
          </div>
        </div>
      )}

      <div className="units-grid">
        {units.map((unit) => (
          <div key={unit.id} className="unit-card">
            <div className="unit-header">
              <h3>{unit.name}</h3>
              <span className="status-badge" style={{ backgroundColor: getStatusColor(unit.status) }}>
                {unit.status}
              </span>
            </div>
            <div className="unit-details">
              <p><strong>👥 Soldiers:</strong> {unit.soldiers}</p>
              <p><strong>📅 Date:</strong> {unit.date}</p>
              <p><strong>🍱 Ration Packs:</strong> {unit.soldiers}</p>
            </div>
            <div className="unit-actions">
              <button className="btn-secondary">View Details</button>
              {unit.status === 'Pending' && (
                <button className="btn-primary">Mark as Transit</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Distribution;
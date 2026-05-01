// filepath: src/components/Passengers.js
import React, { useState } from 'react';

const Passengers = () => {
  const [passengers, setPassengers] = useState([
    { id: 'P001', name: 'John Smith', passport: 'US123456', email: 'john@email.com', phone: '+1-555-0101', class: 'Business', flight: 'AA123' },
    { id: 'P002', name: 'Sarah Johnson', passport: 'UK789012', email: 'sarah@email.com', phone: '+44-555-0102', class: 'Economy', flight: 'UA456' },
    { id: 'P003', name: 'Michael Brown', passport: 'CA345678', email: 'michael@email.com', phone: '+1-555-0103', class: 'First', flight: 'DL789' },
    { id: 'P004', name: 'Emily Davis', passport: 'AU901234', email: 'emily@email.com', phone: '+61-555-0104', class: 'Economy', flight: 'SW101' },
    { id: 'P005', name: 'Robert Wilson', passport: 'DE567890', email: 'robert@email.com', phone: '+49-555-0105', class: 'Business', flight: 'AA202' },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newPassenger, setNewPassenger] = useState({ name: '', passport: '', email: '', phone: '', class: 'Economy', flight: '' });

  const handleAddPassenger = () => {
    const id = `P00${passengers.length + 1}`;
    setPassengers([...passengers, { ...newPassenger, id }]);
    setShowForm(false);
    setNewPassenger({ name: '', passport: '', email: '', phone: '', class: 'Economy', flight: '' });
  };

  const handleDelete = (id) => {
    setPassengers(passengers.filter(p => p.id !== id));
  };

  const getClassColor = (classType) => {
    switch(classType) {
      case 'First': return { backgroundColor: '#fef3c7', color: '#92400e' };
      case 'Business': return { backgroundColor: '#dbeafe', color: '#1e40af' };
      default: return { backgroundColor: '#f3f4f6', color: '#374151' };
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>👤 Passenger Management</h2>
        <button style={styles.addButton} onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add Passenger'}
        </button>
      </div>

      {showForm && (
        <div style={styles.form}>
          <input style={styles.input} placeholder="Full Name" value={newPassenger.name} onChange={e => setNewPassenger({...newPassenger, name: e.target.value})} />
          <input style={styles.input} placeholder="Passport Number" value={newPassenger.passport} onChange={e => setNewPassenger({...newPassenger, passport: e.target.value})} />
          <input style={styles.input} placeholder="Email" value={newPassenger.email} onChange={e => setNewPassenger({...newPassenger, email: e.target.value})} />
          <input style={styles.input} placeholder="Phone" value={newPassenger.phone} onChange={e => setNewPassenger({...newPassenger, phone: e.target.value})} />
          <select style={styles.input} value={newPassenger.class} onChange={e => setNewPassenger({...newPassenger, class: e.target.value})}>
            <option value="Economy">Economy</option>
            <option value="Business">Business</option>
            <option value="First">First</option>
          </select>
          <input style={styles.input} placeholder="Flight Number" value={newPassenger.flight} onChange={e => setNewPassenger({...newPassenger, flight: e.target.value})} />
          <button style={styles.submitButton} onClick={handleAddPassenger}>Add Passenger</button>
        </div>
      )}

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Passport</th>
            <th style={styles.th}>Email</th>
            <th style={styles.th}>Phone</th>
            <th style={styles.th}>Class</th>
            <th style={styles.th}>Flight</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {passengers.map(passenger => (
            <tr key={passenger.id} style={styles.tr}>
              <td style={styles.td}>{passenger.name}</td>
              <td style={styles.td}>{passenger.passport}</td>
              <td style={styles.td}>{passenger.email}</td>
              <td style={styles.td}>{passenger.phone}</td>
              <td style={styles.td}>
                <span style={{...styles.classBadge, ...getClassColor(passenger.class)}}>
                  {passenger.class}
                </span>
              </td>
              <td style={styles.td}>{passenger.flight}</td>
              <td style={styles.td}>
                <button style={styles.deleteButton} onClick={() => handleDelete(passenger.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  container: { padding: '20px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  addButton: { padding: '10px 20px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '14px' },
  form: { display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' },
  input: { padding: '10px', borderRadius: '5px', border: '1px solid #ddd', fontSize: '14px' },
  submitButton: { padding: '10px 20px', backgroundColor: '#16a34a', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' },
  table: { width: '100%', borderCollapse: 'collapse', backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden' },
  th: { backgroundColor: '#1e40af', color: 'white', padding: '12px', textAlign: 'left' },
  tr: { borderBottom: '1px solid #eee' },
  td: { padding: '12px' },
  classBadge: { padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: '500' },
  deleteButton: { padding: '6px 12px', backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' },
};

export default Passengers;
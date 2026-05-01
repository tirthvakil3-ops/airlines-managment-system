// filepath: src/components/Aircraft.js
import React, { useState } from 'react';

const Aircraft = () => {
  const [aircrafts, setAircrafts] = useState([
    { id: 'AC001', registration: 'N123AA', model: 'Boeing 737-800', capacity: 189, status: 'Active', lastMaintenance: '2026-04-15', hoursFlown: 45230 },
    { id: 'AC002', registration: 'N456UA', model: 'Airbus A320-200', capacity: 150, status: 'Active', lastMaintenance: '2026-04-20', hoursFlown: 52100 },
    { id: 'AC003', registration: 'N789DL', model: 'Boeing 757-200', capacity: 200, status: 'Maintenance', lastMaintenance: '2026-04-28', hoursFlown: 38500 },
    { id: 'AC004', registration: 'N101SW', model: 'Boeing 737-700', capacity: 140, status: 'Active', lastMaintenance: '2026-04-10', hoursFlown: 61800 },
    { id: 'AC005', registration: 'N202BB', model: 'Boeing 777-300ER', capacity: 350, status: 'Active', lastMaintenance: '2026-04-25', hoursFlown: 28900 },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newAircraft, setNewAircraft] = useState({ registration: '', model: '', capacity: '', status: 'Active', lastMaintenance: '', hoursFlown: '' });

  const handleAddAircraft = () => {
    const id = `AC00${aircrafts.length + 1}`;
    setAircrafts([...aircrafts, { ...newAircraft, id }]);
    setShowForm(false);
    setNewAircraft({ registration: '', model: '', capacity: '', status: 'Active', lastMaintenance: '', hoursFlown: '' });
  };

  const handleDelete = (id) => {
    setAircrafts(aircrafts.filter(a => a.id !== id));
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Active': return { backgroundColor: '#dcfce7', color: '#166534' };
      case 'Maintenance': return { backgroundColor: '#fef3c7', color: '#92400e' };
      case 'Retired': return { backgroundColor: '#f3f4f6', color: '#6b7280' };
      default: return { backgroundColor: '#f3f4f6', color: '#374151' };
    }
  };

  const totalCapacity = aircrafts.reduce((sum, a) => sum + a.capacity, 0);
  const activeAircraft = aircrafts.filter(a => a.status === 'Active').length;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>🛩️ Aircraft Fleet Management</h2>
        <button style={styles.addButton} onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add Aircraft'}
        </button>
      </div>

      <div style={styles.stats}>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{aircrafts.length}</div>
          <div style={styles.statLabel}>Total Aircraft</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{activeAircraft}</div>
          <div style={styles.statLabel}>Active</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{totalCapacity}</div>
          <div style={styles.statLabel}>Total Seats</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{aircrafts.filter(a => a.status === 'Maintenance').length}</div>
          <div style={styles.statLabel}>In Maintenance</div>
        </div>
      </div>

      {showForm && (
        <div style={styles.form}>
          <input style={styles.input} placeholder="Registration (e.g. N123AA)" value={newAircraft.registration} onChange={e => setNewAircraft({...newAircraft, registration: e.target.value})} />
          <input style={styles.input} placeholder="Model (e.g. Boeing 737-800)" value={newAircraft.model} onChange={e => setNewAircraft({...newAircraft, model: e.target.value})} />
          <input style={styles.input} type="number" placeholder="Capacity" value={newAircraft.capacity} onChange={e => setNewAircraft({...newAircraft, capacity: parseInt(e.target.value)})} />
          <select style={styles.input} value={newAircraft.status} onChange={e => setNewAircraft({...newAircraft, status: e.target.value})}>
            <option value="Active">Active</option>
            <option value="Maintenance">Maintenance</option>
            <option value="Retired">Retired</option>
          </select>
          <input style={styles.input} type="date" placeholder="Last Maintenance" value={newAircraft.lastMaintenance} onChange={e => setNewAircraft({...newAircraft, lastMaintenance: e.target.value})} />
          <input style={styles.input} type="number" placeholder="Hours Flown" value={newAircraft.hoursFlown} onChange={e => setNewAircraft({...newAircraft, hoursFlown: parseInt(e.target.value)})} />
          <button style={styles.submitButton} onClick={handleAddAircraft}>Add Aircraft</button>
        </div>
      )}

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Registration</th>
            <th style={styles.th}>Model</th>
            <th style={styles.th}>Capacity</th>
            <th style={styles.th}>Hours Flown</th>
            <th style={styles.th}>Last Maintenance</th>
            <th style={styles.th}>Status</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {aircrafts.map(aircraft => (
            <tr key={aircraft.id} style={styles.tr}>
              <td style={styles.td}><strong>{aircraft.registration}</strong></td>
              <td style={styles.td}>{aircraft.model}</td>
              <td style={styles.td}>{aircraft.capacity}</td>
              <td style={styles.td}>{aircraft.hoursFlown.toLocaleString()}</td>
              <td style={styles.td}>{aircraft.lastMaintenance}</td>
              <td style={styles.td}>
                <span style={{...styles.statusBadge, ...getStatusColor(aircraft.status)}}>
                  {aircraft.status}
                </span>
              </td>
              <td style={styles.td}>
                <button style={styles.deleteButton} onClick={() => handleDelete(aircraft.id)}>Remove</button>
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
  stats: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px', marginBottom: '20px' },
  statCard: { backgroundColor: 'white', padding: '20px', borderRadius: '8px', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
  statValue: { fontSize: '28px', fontWeight: 'bold', color: '#1e40af' },
  statLabel: { fontSize: '14px', color: '#6b7280', marginTop: '5px' },
  form: { display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' },
  input: { padding: '10px', borderRadius: '5px', border: '1px solid #ddd', fontSize: '14px' },
  submitButton: { padding: '10px 20px', backgroundColor: '#16a34a', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' },
  table: { width: '100%', borderCollapse: 'collapse', backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden' },
  th: { backgroundColor: '#1e40af', color: 'white', padding: '12px', textAlign: 'left' },
  tr: { borderBottom: '1px solid #eee' },
  td: { padding: '12px' },
  statusBadge: { padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: '500' },
  deleteButton: { padding: '6px 12px', backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' },
};

export default Aircraft;
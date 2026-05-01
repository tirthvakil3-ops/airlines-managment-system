// filepath: src/components/Crew.js
import React, { useState } from 'react';

const Crew = () => {
  const [crew, setCrew] = useState([
    { id: 'CR001', name: 'Captain James Wilson', role: 'Pilot', license: 'ATP-12345', flightHours: 12500, status: 'On Duty', assignedFlight: 'AA123' },
    { id: 'CR002', name: 'First Officer Mary Smith', role: 'Co-Pilot', license: 'CP-67890', flightHours: 4500, status: 'On Duty', assignedFlight: 'AA123' },
    { id: 'CR003', name: 'Lead Flight Attendant Robert Chen', role: 'Lead Attendant', license: 'FA-11111', flightHours: 8200, status: 'Off Duty', assignedFlight: '-' },
    { id: 'CR004', name: 'Flight Attendant Lisa Anderson', role: 'Attendant', license: 'FA-22222', flightHours: 3100, status: 'On Duty', assignedFlight: 'UA456' },
    { id: 'CR005', name: 'Captain David Brown', role: 'Pilot', license: 'ATP-55555', flightHours: 15200, status: 'Rest', assignedFlight: '-' },
    { id: 'CR006', name: 'Flight Attendant Jennifer Lee', role: 'Attendant', license: 'FA-33333', flightHours: 2800, status: 'On Duty', assignedFlight: 'DL789' },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newCrew, setNewCrew] = useState({ name: '', role: 'Pilot', license: '', flightHours: '', status: 'Off Duty', assignedFlight: '-' });

  const handleAddCrew = () => {
    const id = `CR00${crew.length + 1}`;
    setCrew([...crew, { ...newCrew, id, flightHours: parseInt(newCrew.flightHours) || 0 }]);
    setShowForm(false);
    setNewCrew({ name: '', role: 'Pilot', license: '', flightHours: '', status: 'Off Duty', assignedFlight: '-' });
  };

  const handleDelete = (id) => {
    setCrew(crew.filter(c => c.id !== id));
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'On Duty': return { backgroundColor: '#dbeafe', color: '#1e40af' };
      case 'Off Duty': return { backgroundColor: '#f3f4f6', color: '#6b7280' };
      case 'Rest': return { backgroundColor: '#fef3c7', color: '#92400e' };
      default: return { backgroundColor: '#f3f4f6', color: '#374151' };
    }
  };

  const getRoleColor = (role) => {
    if (role.includes('Pilot')) return { backgroundColor: '#1e40af', color: 'white' };
    if (role.includes('Co-Pilot')) return { backgroundColor: '#3b82f6', color: 'white' };
    return { backgroundColor: '#10b981', color: 'white' };
  };

  const onDutyCount = crew.filter(c => c.status === 'On Duty').length;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>👨‍✈️ Crew Management</h2>
        <button style={styles.addButton} onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add Crew Member'}
        </button>
      </div>

      <div style={styles.stats}>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{crew.length}</div>
          <div style={styles.statLabel}>Total Crew</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{onDutyCount}</div>
          <div style={styles.statLabel}>On Duty</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{crew.filter(c => c.role.includes('Pilot')).length}</div>
          <div style={styles.statLabel}>Pilots</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{crew.filter(c => c.role.includes('Attendant')).length}</div>
          <div style={styles.statLabel}>Attendants</div>
        </div>
      </div>

      {showForm && (
        <div style={styles.form}>
          <input style={styles.input} placeholder="Full Name" value={newCrew.name} onChange={e => setNewCrew({...newCrew, name: e.target.value})} />
          <select style={styles.input} value={newCrew.role} onChange={e => setNewCrew({...newCrew, role: e.target.value})}>
            <option value="Pilot">Pilot</option>
            <option value="Co-Pilot">Co-Pilot</option>
            <option value="Lead Attendant">Lead Attendant</option>
            <option value="Attendant">Attendant</option>
          </select>
          <input style={styles.input} placeholder="License Number" value={newCrew.license} onChange={e => setNewCrew({...newCrew, license: e.target.value})} />
          <input style={styles.input} type="number" placeholder="Flight Hours" value={newCrew.flightHours} onChange={e => setNewCrew({...newCrew, flightHours: e.target.value})} />
          <select style={styles.input} value={newCrew.status} onChange={e => setNewCrew({...newCrew, status: e.target.value})}>
            <option value="Off Duty">Off Duty</option>
            <option value="On Duty">On Duty</option>
            <option value="Rest">Rest</option>
          </select>
          <input style={styles.input} placeholder="Assigned Flight" value={newCrew.assignedFlight} onChange={e => setNewCrew({...newCrew, assignedFlight: e.target.value})} />
          <button style={styles.submitButton} onClick={handleAddCrew}>Add Crew</button>
        </div>
      )}

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Name</th>
            <th style={styles.th}>Role</th>
            <th style={styles.th}>License</th>
            <th style={styles.th}>Flight Hours</th>
            <th style={styles.th}>Assigned Flight</th>
            <th style={styles.th}>Status</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {crew.map(member => (
            <tr key={member.id} style={styles.tr}>
              <td style={styles.td}><strong>{member.name}</strong></td>
              <td style={styles.td}>
                <span style={{...styles.roleBadge, ...getRoleColor(member.role)}}>
                  {member.role}
                </span>
              </td>
              <td style={styles.td}>{member.license}</td>
              <td style={styles.td}>{member.flightHours.toLocaleString()}</td>
              <td style={styles.td}>{member.assignedFlight}</td>
              <td style={styles.td}>
                <span style={{...styles.statusBadge, ...getStatusColor(member.status)}}>
                  {member.status}
                </span>
              </td>
              <td style={styles.td}>
                <button style={styles.deleteButton} onClick={() => handleDelete(member.id)}>Remove</button>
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
  roleBadge: { padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: '500' },
  statusBadge: { padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: '500' },
  deleteButton: { padding: '6px 12px', backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' },
};

export default Crew;
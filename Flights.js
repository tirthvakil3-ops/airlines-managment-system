// filepath: src/components/Flights.js
import React, { useState } from 'react';

const Flights = () => {
  const [flights, setFlights] = useState([
    { id: 'FL001', flightNumber: 'AA123', origin: 'JFK', destination: 'LAX', departure: '08:00', arrival: '11:30', aircraft: 'Boeing 737', status: 'On Time', date: '2026-05-01' },
    { id: 'FL002', flightNumber: 'UA456', origin: 'SFO', destination: 'ORD', departure: '10:00', arrival: '16:15', aircraft: 'Airbus A320', status: 'On Time', date: '2026-05-01' },
    { id: 'FL003', flightNumber: 'DL789', origin: 'MIA', destination: 'ATL', departure: '12:30', arrival: '14:45', aircraft: 'Boeing 757', status: 'Delayed', date: '2026-05-01' },
    { id: 'FL004', flightNumber: 'SW101', origin: 'DEN', destination: 'PHX', departure: '14:00', arrival: '15:30', aircraft: 'Boeing 737', status: 'On Time', date: '2026-05-01' },
    { id: 'FL005', flightNumber: 'AA202', origin: 'LAX', destination: 'JFK', departure: '16:00', arrival: '23:30', aircraft: 'Boeing 777', status: 'On Time', date: '2026-05-01' },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newFlight, setNewFlight] = useState({ flightNumber: '', origin: '', destination: '', departure: '', arrival: '', aircraft: '', status: 'On Time', date: '' });

  const handleAddFlight = () => {
    const id = `FL00${flights.length + 1}`;
    setFlights([...flights, { ...newFlight, id }]);
    setShowForm(false);
    setNewFlight({ flightNumber: '', origin: '', destination: '', departure: '', arrival: '', aircraft: '', status: 'On Time', date: '' });
  };

  const handleDelete = (id) => {
    setFlights(flights.filter(f => f.id !== id));
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>✈️ Flight Management</h2>
        <button style={styles.addButton} onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add Flight'}
        </button>
      </div>

      {showForm && (
        <div style={styles.form}>
          <input style={styles.input} placeholder="Flight Number" value={newFlight.flightNumber} onChange={e => setNewFlight({...newFlight, flightNumber: e.target.value})} />
          <input style={styles.input} placeholder="Origin" value={newFlight.origin} onChange={e => setNewFlight({...newFlight, origin: e.target.value})} />
          <input style={styles.input} placeholder="Destination" value={newFlight.destination} onChange={e => setNewFlight({...newFlight, destination: e.target.value})} />
          <input style={styles.input} type="time" value={newFlight.departure} onChange={e => setNewFlight({...newFlight, departure: e.target.value})} />
          <input style={styles.input} type="time" value={newFlight.arrival} onChange={e => setNewFlight({...newFlight, arrival: e.target.value})} />
          <input style={styles.input} placeholder="Aircraft" value={newFlight.aircraft} onChange={e => setNewFlight({...newFlight, aircraft: e.target.value})} />
          <input style={styles.input} type="date" value={newFlight.date} onChange={e => setNewFlight({...newFlight, date: e.target.value})} />
          <button style={styles.submitButton} onClick={handleAddFlight}>Add Flight</button>
        </div>
      )}

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Flight #</th>
            <th style={styles.th}>Origin</th>
            <th style={styles.th}>Destination</th>
            <th style={styles.th}>Departure</th>
            <th style={styles.th}>Arrival</th>
            <th style={styles.th}>Aircraft</th>
            <th style={styles.th}>Status</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {flights.map(flight => (
            <tr key={flight.id} style={styles.tr}>
              <td style={styles.td}>{flight.flightNumber}</td>
              <td style={styles.td}>{flight.origin}</td>
              <td style={styles.td}>{flight.destination}</td>
              <td style={styles.td}>{flight.departure}</td>
              <td style={styles.td}>{flight.arrival}</td>
              <td style={styles.td}>{flight.aircraft}</td>
              <td style={styles.td}>
                <span style={flight.status === 'On Time' ? styles.statusOnTime : styles.statusDelayed}>
                  {flight.status}
                </span>
              </td>
              <td style={styles.td}>
                <button style={styles.deleteButton} onClick={() => handleDelete(flight.id)}>Delete</button>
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
  statusOnTime: { padding: '4px 8px', backgroundColor: '#dcfce7', color: '#166534', borderRadius: '4px', fontSize: '12px' },
  statusDelayed: { padding: '4px 8px', backgroundColor: '#fee2e2', color: '#991b1b', borderRadius: '4px', fontSize: '12px' },
  deleteButton: { padding: '6px 12px', backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' },
};

export default Flights;
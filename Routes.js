// filepath: src/components/Routes.js
import React, { useState } from 'react';

const Routes = () => {
  const [routes, setRoutes] = useState([
    { id: 'RT001', origin: 'JFK', originCity: 'New York', destination: 'LAX', destinationCity: 'Los Angeles', distance: 2475, duration: '5h 30m', frequency: '12/day', aircraft: 'Boeing 737/777' },
    { id: 'RT002', origin: 'SFO', originCity: 'San Francisco', destination: 'ORD', destinationCity: 'Chicago', distance: 1846, duration: '4h 15m', frequency: '8/day', aircraft: 'Airbus A320' },
    { id: 'RT003', origin: 'MIA', originCity: 'Miami', destination: 'ATL', destinationCity: 'Atlanta', distance: 594, duration: '2h 15m', frequency: '10/day', aircraft: 'Boeing 757' },
    { id: 'RT004', origin: 'DEN', originCity: 'Denver', destination: 'PHX', destinationCity: 'Phoenix', distance: 586, duration: '1h 30m', frequency: '6/day', aircraft: 'Boeing 737' },
    { id: 'RT005', origin: 'LAX', originCity: 'Los Angeles', destination: 'JFK', destinationCity: 'New York', distance: 2475, duration: '5h 30m', frequency: '14/day', aircraft: 'Boeing 777' },
    { id: 'RT006', origin: 'SEA', originCity: 'Seattle', destination: 'BOS', destinationCity: 'Boston', distance: 2498, duration: '5h 00m', frequency: '4/day', aircraft: 'Boeing 787' },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newRoute, setNewRoute] = useState({ origin: '', originCity: '', destination: '', destinationCity: '', distance: '', duration: '', frequency: '', aircraft: '' });

  const handleAddRoute = () => {
    const id = `RT00${routes.length + 1}`;
    setRoutes([...routes, { ...newRoute, id, distance: parseInt(newRoute.distance) || 0 }]);
    setShowForm(false);
    setNewRoute({ origin: '', originCity: '', destination: '', destinationCity: '', distance: '', duration: '', frequency: '', aircraft: '' });
  };

  const handleDelete = (id) => {
    setRoutes(routes.filter(r => r.id !== id));
  };

  const totalDistance = routes.reduce((sum, r) => sum + r.distance, 0);
  const avgDuration = routes.reduce((sum, r) => sum + parseInt(r.duration), 0) / routes.length;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>🗺️ Route Management</h2>
        <button style={styles.addButton} onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add Route'}
        </button>
      </div>

      <div style={styles.stats}>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{routes.length}</div>
          <div style={styles.statLabel}>Active Routes</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{totalDistance.toLocaleString()}</div>
          <div style={styles.statLabel}>Total Miles</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{Math.round(avgDuration)}h</div>
          <div style={styles.statLabel}>Avg Duration</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{routes.reduce((sum, r) => sum + parseInt(r.frequency), 0)}</div>
          <div style={styles.statLabel}>Flights/Day</div>
        </div>
      </div>

      {showForm && (
        <div style={styles.form}>
          <input style={styles.input} placeholder="Origin Code (e.g. JFK)" value={newRoute.origin} onChange={e => setNewRoute({...newRoute, origin: e.target.value})} />
          <input style={styles.input} placeholder="Origin City" value={newRoute.originCity} onChange={e => setNewRoute({...newRoute, originCity: e.target.value})} />
          <input style={styles.input} placeholder="Destination Code" value={newRoute.destination} onChange={e => setNewRoute({...newRoute, destination: e.target.value})} />
          <input style={styles.input} placeholder="Destination City" value={newRoute.destinationCity} onChange={e => setNewRoute({...newRoute, destinationCity: e.target.value})} />
          <input style={styles.input} type="number" placeholder="Distance (miles)" value={newRoute.distance} onChange={e => setNewRoute({...newRoute, distance: e.target.value})} />
          <input style={styles.input} placeholder="Duration (e.g. 5h 30m)" value={newRoute.duration} onChange={e => setNewRoute({...newRoute, duration: e.target.value})} />
          <input style={styles.input} placeholder="Frequency (e.g. 8/day)" value={newRoute.frequency} onChange={e => setNewRoute({...newRoute, frequency: e.target.value})} />
          <input style={styles.input} placeholder="Aircraft Type" value={newRoute.aircraft} onChange={e => setNewRoute({...newRoute, aircraft: e.target.value})} />
          <button style={styles.submitButton} onClick={handleAddRoute}>Add Route</button>
        </div>
      )}

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Route</th>
            <th style={styles.th}>Distance</th>
            <th style={styles.th}>Duration</th>
            <th style={styles.th}>Frequency</th>
            <th style={styles.th}>Aircraft</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {routes.map(route => (
            <tr key={route.id} style={styles.tr}>
              <td style={styles.td}>
                <div style={styles.routeCell}>
                  <span style={styles.airportCode}>{route.origin}</span>
                  <span style={styles.arrow}>→</span>
                  <span style={styles.airportCode}>{route.destination}</span>
                  <div style={styles.cityNames}>{route.originCity} to {route.destinationCity}</div>
                </div>
              </td>
              <td style={styles.td}>{route.distance.toLocaleString()} mi</td>
              <td style={styles.td}>{route.duration}</td>
              <td style={styles.td}>{route.frequency}</td>
              <td style={styles.td}>{route.aircraft}</td>
              <td style={styles.td}>
                <button style={styles.deleteButton} onClick={() => handleDelete(route.id)}>Remove</button>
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
  routeCell: { display: 'flex', alignItems: 'center', gap: '8px' },
  airportCode: { fontWeight: 'bold', color: '#1e40af', fontSize: '16px' },
  arrow: { color: '#6b7280' },
  cityNames: { fontSize: '12px', color: '#6b7280' },
  deleteButton: { padding: '6px 12px', backgroundColor: '#dc2626', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' },
};

export default Routes;
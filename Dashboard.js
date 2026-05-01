// filepath: src/components/Dashboard.js
import React from 'react';

const Dashboard = () => {
  const stats = [
    { title: 'Active Flights', value: '24', icon: '✈️', color: '#1e40af' },
    { title: 'Passengers Today', value: '3,842', icon: '👤', color: '#16a34a' },
    { title: 'On-Time Rate', value: '94.2%', icon: '⏱️', color: '#f59e0b' },
    { title: 'Aircraft in Fleet', value: '12', icon: '🛩️', color: '#7c3aed' },
  ];

  const recentActivity = [
    { id: 1, action: 'Flight Departed', flight: 'AA123', route: 'JFK → LAX', time: '10 min ago' },
    { id: 2, action: 'New Booking', passenger: 'John Smith', ref: 'ABC123', time: '25 min ago' },
    { id: 3, action: 'Crew Assigned', flight: 'UA456', crew: '5 members', time: '1 hour ago' },
    { id: 4, action: 'Maintenance Complete', aircraft: 'N123AA', type: 'Boeing 737', time: '2 hours ago' },
  ];

  return (
    <div style={styles.dashboard}>
      <h2 style={styles.title}>✈️ Airline Operations Dashboard</h2>
      <div style={styles.statsGrid}>
        {stats.map((stat, index) => (
          <div key={index} style={{...styles.statCard, borderLeft: `4px solid ${stat.color}`}}>
            <span style={styles.statIcon}>{stat.icon}</span>
            <div style={styles.statInfo}>
              <h3 style={styles.statValue}>{stat.value}</h3>
              <p style={styles.statTitle}>{stat.title}</p>
            </div>
          </div>
        ))}
      </div>
      <div style={styles.recentActivity}>
        <h3 style={styles.activityTitle}>📋 Today's Operations</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Action</th>
              <th style={styles.th}>Details</th>
              <th style={styles.th}>Reference</th>
              <th style={styles.th}>Time</th>
            </tr>
          </thead>
          <tbody>
            {recentActivity.map((activity) => (
              <tr key={activity.id} style={styles.tr}>
                <td style={styles.td}><strong>{activity.action}</strong></td>
                <td style={styles.td}>{activity.flight || activity.passenger || activity.aircraft}</td>
                <td style={styles.td}>{activity.route || activity.ref || activity.crew || activity.type}</td>
                <td style={styles.td}>{activity.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const styles = {
  dashboard: { padding: '20px' },
  title: { marginBottom: '20px', color: '#1e40af' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px', marginBottom: '30px' },
  statCard: { backgroundColor: 'white', padding: '20px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '15px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
  statIcon: { fontSize: '32px' },
  statInfo: {},
  statValue: { fontSize: '28px', fontWeight: 'bold', color: '#1e40af', margin: 0 },
  statTitle: { fontSize: '14px', color: '#6b7280', margin: '5px 0 0 0' },
  recentActivity: { backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
  activityTitle: { marginBottom: '15px', color: '#374151' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { backgroundColor: '#1e40af', color: 'white', padding: '12px', textAlign: 'left' },
  tr: { borderBottom: '1px solid #eee' },
  td: { padding: '12px' },
};

export default Dashboard;
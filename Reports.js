// filepath: src/components/Reports.js
import React, { useState } from 'react';

const Reports = () => {
  const [reportType, setReportType] = useState('operations');

  const operationsReport = [
    { flight: 'AA123', route: 'JFK → LAX', departure: '08:00', arrival: '11:30', status: 'On Time', passengers: 178 },
    { flight: 'UA456', route: 'SFO → ORD', departure: '10:00', arrival: '16:15', status: 'Delayed', passengers: 142 },
    { flight: 'DL789', route: 'MIA → ATL', departure: '12:30', arrival: '14:45', status: 'On Time', passengers: 165 },
    { flight: 'SW101', route: 'DEN → PHX', departure: '14:00', arrival: '15:30', status: 'On Time', passengers: 128 },
    { flight: 'AA202', route: 'LAX → JFK', departure: '16:00', arrival: '23:30', status: 'On Time', passengers: 312 },
  ];

  const revenueReport = [
    { route: 'JFK → LAX', bookings: 890, revenue: 445000, loadFactor: '92%' },
    { route: 'SFO → ORD', bookings: 654, revenue: 287000, loadFactor: '85%' },
    { route: 'MIA → ATL', bookings: 723, revenue: 198000, loadFactor: '88%' },
    { route: 'DEN → PHX', bookings: 445, revenue: 89000, loadFactor: '78%' },
    { route: 'LAX → JFK', bookings: 1245, revenue: 622000, loadFactor: '95%' },
  ];

  const performanceReport = [
    { metric: 'On-Time Departure', value: '94.2%', target: '95%', status: 'Good' },
    { metric: 'On-Time Arrival', value: '91.8%', target: '90%', status: 'Excellent' },
    { metric: 'Load Factor', value: '87.5%', target: '85%', status: 'Excellent' },
    { metric: 'Customer Satisfaction', value: '4.2/5', target: '4.0/5', status: 'Good' },
    { metric: 'Baggage Handling', value: '99.2%', target: '99%', status: 'Excellent' },
  ];

  const renderReport = () => {
    switch(reportType) {
      case 'operations':
        return (
          <div style={styles.reportContent}>
            <h3 style={styles.reportTitle}>✈️ Flight Operations Report</h3>
            <p style={styles.reportPeriod}>Date: May 1, 2026</p>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Flight</th>
                  <th style={styles.th}>Route</th>
                  <th style={styles.th}>Departure</th>
                  <th style={styles.th}>Arrival</th>
                  <th style={styles.th}>Passengers</th>
                  <th style={styles.th}>Status</th>
                </tr>
              </thead>
              <tbody>
                {operationsReport.map((row, index) => (
                  <tr key={index} style={styles.tr}>
                    <td style={styles.td}><strong>{row.flight}</strong></td>
                    <td style={styles.td}>{row.route}</td>
                    <td style={styles.td}>{row.departure}</td>
                    <td style={styles.td}>{row.arrival}</td>
                    <td style={styles.td}>{row.passengers}</td>
                    <td style={styles.td}>
                      <span style={row.status === 'On Time' ? styles.statusOnTime : styles.statusDelayed}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case 'revenue':
        return (
          <div style={styles.reportContent}>
            <h3 style={styles.reportTitle}>💰 Revenue Report</h3>
            <p style={styles.reportPeriod}>Period: May 2026</p>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Route</th>
                  <th style={styles.th}>Bookings</th>
                  <th style={styles.th}>Revenue</th>
                  <th style={styles.th}>Load Factor</th>
                </tr>
              </thead>
              <tbody>
                {revenueReport.map((row, index) => (
                  <tr key={index} style={styles.tr}>
                    <td style={styles.td}><strong>{row.route}</strong></td>
                    <td style={styles.td}>{row.bookings}</td>
                    <td style={styles.td}>${row.revenue.toLocaleString()}</td>
                    <td style={styles.td}>{row.loadFactor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={styles.summary}>
              <strong>Total Revenue: </strong>${revenueReport.reduce((sum, r) => sum + r.revenue, 0).toLocaleString()}
            </div>
          </div>
        );
      case 'performance':
        return (
          <div style={styles.reportContent}>
            <h3 style={styles.reportTitle}>📊 Performance Metrics</h3>
            <p style={styles.reportPeriod}>Period: May 2026</p>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Metric</th>
                  <th style={styles.th}>Current Value</th>
                  <th style={styles.th}>Target</th>
                  <th style={styles.th}>Status</th>
                </tr>
              </thead>
              <tbody>
                {performanceReport.map((row, index) => (
                  <tr key={index} style={styles.tr}>
                    <td style={styles.td}><strong>{row.metric}</strong></td>
                    <td style={styles.td}>{row.value}</td>
                    <td style={styles.td}>{row.target}</td>
                    <td style={styles.td}>
                      <span style={row.status === 'Excellent' ? styles.statusExcellent : row.status === 'Good' ? styles.statusGood : styles.statusWarning}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>📈 Airline Reports</h2>
      <div style={styles.tabs}>
        <button style={reportType === 'operations' ? styles.activeTab : styles.tab} onClick={() => setReportType('operations')}>
          Operations
        </button>
        <button style={reportType === 'revenue' ? styles.activeTab : styles.tab} onClick={() => setReportType('revenue')}>
          Revenue
        </button>
        <button style={reportType === 'performance' ? styles.activeTab : styles.tab} onClick={() => setReportType('performance')}>
          Performance
        </button>
      </div>
      {renderReport()}
    </div>
  );
};

const styles = {
  container: { padding: '20px' },
  title: { marginBottom: '20px', color: '#1e40af' },
  tabs: { display: 'flex', gap: '10px', marginBottom: '20px' },
  tab: { padding: '10px 20px', backgroundColor: '#f3f4f6', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '14px' },
  activeTab: { padding: '10px 20px', backgroundColor: '#1e40af', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '14px' },
  reportContent: { backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' },
  reportTitle: { marginBottom: '5px', color: '#374151' },
  reportPeriod: { color: '#6b7280', marginBottom: '20px', fontSize: '14px' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { backgroundColor: '#1e40af', color: 'white', padding: '12px', textAlign: 'left' },
  tr: { borderBottom: '1px solid #eee' },
  td: { padding: '12px' },
  statusOnTime: { padding: '4px 8px', backgroundColor: '#dcfce7', color: '#166534', borderRadius: '4px', fontSize: '12px' },
  statusDelayed: { padding: '4px 8px', backgroundColor: '#fee2e2', color: '#991b1b', borderRadius: '4px', fontSize: '12px' },
  statusExcellent: { padding: '4px 8px', backgroundColor: '#dcfce7', color: '#166534', borderRadius: '4px', fontSize: '12px' },
  statusGood: { padding: '4px 8px', backgroundColor: '#dbeafe', color: '#1e40af', borderRadius: '4px', fontSize: '12px' },
  statusWarning: { padding: '4px 8px', backgroundColor: '#fef3c7', color: '#92400e', borderRadius: '4px', fontSize: '12px' },
  summary: { marginTop: '20px', padding: '15px', backgroundColor: '#f3f4f6', borderRadius: '5px', fontSize: '16px' },
};

export default Reports;
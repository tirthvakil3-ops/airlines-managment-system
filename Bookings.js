// filepath: src/components/Bookings.js
import React, { useState } from 'react';

const Bookings = () => {
  const [bookings, setBookings] = useState([
    { id: 'BK001', bookingRef: 'ABC123', passenger: 'John Smith', flight: 'AA123', route: 'JFK → LAX', date: '2026-05-01', status: 'Confirmed', seat: '12A', price: 450 },
    { id: 'BK002', bookingRef: 'DEF456', passenger: 'Sarah Johnson', flight: 'UA456', route: 'SFO → ORD', date: '2026-05-01', status: 'Confirmed', seat: '8B', price: 380 },
    { id: 'BK003', bookingRef: 'GHI789', passenger: 'Michael Brown', flight: 'DL789', route: 'MIA → ATL', date: '2026-05-01', status: 'Pending', seat: '15C', price: 290 },
    { id: 'BK004', bookingRef: 'JKL012', passenger: 'Emily Davis', flight: 'SW101', route: 'DEN → PHX', date: '2026-05-01', status: 'Confirmed', seat: '3A', price: 220 },
    { id: 'BK005', bookingRef: 'MNO345', passenger: 'Robert Wilson', flight: 'AA202', route: 'LAX → JFK', date: '2026-05-01', status: 'Cancelled', seat: '20F', price: 520 },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [newBooking, setNewBooking] = useState({ bookingRef: '', passenger: '', flight: '', route: '', date: '', status: 'Pending', seat: '', price: '' });

  const handleAddBooking = () => {
    const id = `BK00${bookings.length + 1}`;
    setBookings([...bookings, { ...newBooking, id }]);
    setShowForm(false);
    setNewBooking({ bookingRef: '', passenger: '', flight: '', route: '', date: '', status: 'Pending', seat: '', price: '' });
  };

  const handleDelete = (id) => {
    setBookings(bookings.filter(b => b.id !== id));
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Confirmed': return { backgroundColor: '#dcfce7', color: '#166534' };
      case 'Pending': return { backgroundColor: '#fef3c7', color: '#92400e' };
      case 'Cancelled': return { backgroundColor: '#fee2e2', color: '#991b1b' };
      default: return { backgroundColor: '#f3f4f6', color: '#374151' };
    }
  };

  const totalRevenue = bookings.filter(b => b.status === 'Confirmed').reduce((sum, b) => sum + b.price, 0);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>🎫 Booking Management</h2>
        <button style={styles.addButton} onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ New Booking'}
        </button>
      </div>

      <div style={styles.stats}>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{bookings.length}</div>
          <div style={styles.statLabel}>Total Bookings</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{bookings.filter(b => b.status === 'Confirmed').length}</div>
          <div style={styles.statLabel}>Confirmed</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>${totalRevenue}</div>
          <div style={styles.statLabel}>Revenue</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statValue}>{bookings.filter(b => b.status === 'Pending').length}</div>
          <div style={styles.statLabel}>Pending</div>
        </div>
      </div>

      {showForm && (
        <div style={styles.form}>
          <input style={styles.input} placeholder="Booking Reference" value={newBooking.bookingRef} onChange={e => setNewBooking({...newBooking, bookingRef: e.target.value})} />
          <input style={styles.input} placeholder="Passenger Name" value={newBooking.passenger} onChange={e => setNewBooking({...newBooking, passenger: e.target.value})} />
          <input style={styles.input} placeholder="Flight Number" value={newBooking.flight} onChange={e => setNewBooking({...newBooking, flight: e.target.value})} />
          <input style={styles.input} placeholder="Route (e.g. JFK → LAX)" value={newBooking.route} onChange={e => setNewBooking({...newBooking, route: e.target.value})} />
          <input style={styles.input} type="date" value={newBooking.date} onChange={e => setNewBooking({...newBooking, date: e.target.value})} />
          <input style={styles.input} placeholder="Seat" value={newBooking.seat} onChange={e => setNewBooking({...newBooking, seat: e.target.value})} />
          <input style={styles.input} type="number" placeholder="Price" value={newBooking.price} onChange={e => setNewBooking({...newBooking, price: e.target.value})} />
          <button style={styles.submitButton} onClick={handleAddBooking}>Create Booking</button>
        </div>
      )}

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Ref</th>
            <th style={styles.th}>Passenger</th>
            <th style={styles.th}>Flight</th>
            <th style={styles.th}>Route</th>
            <th style={styles.th}>Date</th>
            <th style={styles.th}>Seat</th>
            <th style={styles.th}>Price</th>
            <th style={styles.th}>Status</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map(booking => (
            <tr key={booking.id} style={styles.tr}>
              <td style={styles.td}><strong>{booking.bookingRef}</strong></td>
              <td style={styles.td}>{booking.passenger}</td>
              <td style={styles.td}>{booking.flight}</td>
              <td style={styles.td}>{booking.route}</td>
              <td style={styles.td}>{booking.date}</td>
              <td style={styles.td}>{booking.seat}</td>
              <td style={styles.td}>${booking.price}</td>
              <td style={styles.td}>
                <span style={{...styles.statusBadge, ...getStatusColor(booking.status)}}>
                  {booking.status}
                </span>
              </td>
              <td style={styles.td}>
                <button style={styles.deleteButton} onClick={() => handleDelete(booking.id)}>Cancel</button>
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

export default Bookings;
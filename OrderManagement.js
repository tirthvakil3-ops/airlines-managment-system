// filepath: src/components/OrderManagement.js
import React, { useState } from 'react';

const OrderManagement = () => {
  const [orders, setOrders] = useState([
    { id: 'ORD-001', unit: 'Alpha Company', items: 'Rice, Dal, Oil', quantity: '120 rations', status: 'Approved', date: '2026-04-25', requestedBy: 'Capt. Kumar', approvedBy: 'Maj. Singh' },
    { id: 'ORD-002', unit: 'Bravo Company', items: 'Rice, Vegetables, Milk', quantity: '95 rations', status: 'Pending', date: '2026-04-26', requestedBy: 'Lt. Sharma', approvedBy: '-' },
    { id: 'ORD-003', unit: 'Charlie Company', items: 'Chicken, Eggs, Bread', quantity: '110 rations', status: 'In Transit', date: '2026-04-26', requestedBy: 'Capt. Verma', approvedBy: 'Maj. Singh' },
    { id: 'ORD-004', unit: 'Delta Company', items: 'Rice, Dal, Sugar', quantity: '85 rations', status: 'Delivered', date: '2026-04-24', requestedBy: 'Sub. Patel', approvedBy: 'Maj. Singh' },
    { id: 'ORD-005', unit: 'Echo Company', items: 'Fresh Vegetables, Fruits', quantity: '100 rations', status: 'Pending', date: '2026-04-26', requestedBy: 'Lt. Joshi', approvedBy: '-' },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [newOrder, setNewOrder] = useState({
    unit: '', items: '', quantity: '', requestedBy: ''
  });
  const [filterStatus, setFilterStatus] = useState('All');

  const filteredOrders = orders.filter(order => 
    filterStatus === 'All' || order.status === filterStatus
  );

  const handleCreateOrder = () => {
    if (newOrder.unit && newOrder.items && newOrder.quantity) {
      const order = {
        ...newOrder,
        id: `ORD-${String(orders.length + 1).padStart(3, '0')}`,
        status: 'Pending',
        date: new Date().toISOString().split('T')[0],
        approvedBy: '-'
      };
      setOrders([...orders, order]);
      setNewOrder({ unit: '', items: '', quantity: '', requestedBy: '' });
      setShowModal(false);
    }
  };

  const handleApprove = (id) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: 'Approved', approvedBy: 'Admin' } : o));
  };

  const handleDispatch = (id) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: 'In Transit' } : o));
  };

  const handleDeliver = (id) => {
    setOrders(orders.map(o => o.id === id ? { ...o, status: 'Delivered' } : o));
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Approved': return '#1565c0';
      case 'Pending': return '#f57c00';
      case 'In Transit': return '#7b1fa2';
      case 'Delivered': return '#2e7d32';
      case 'Rejected': return '#c62828';
      default: return '#757575';
    }
  };

  return (
    <div className="order-management">
      <div className="page-header">
        <h2>📋 Order Management</h2>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          + Create New Order
        </button>
      </div>

      <div className="filters">
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="filter-select">
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="In Transit">In Transit</option>
          <option value="Delivered">Delivered</option>
        </select>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Unit</th>
            <th>Items</th>
            <th>Quantity</th>
            <th>Date</th>
            <th>Requested By</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredOrders.map(order => (
            <tr key={order.id}>
              <td><strong>{order.id}</strong></td>
              <td>{order.unit}</td>
              <td>{order.items}</td>
              <td>{order.quantity}</td>
              <td>{order.date}</td>
              <td>{order.requestedBy}</td>
              <td>
                <span className="status-badge" style={{ backgroundColor: getStatusColor(order.status) }}>
                  {order.status}
                </span>
              </td>
              <td>
                {order.status === 'Pending' && (
                  <button className="btn-sm btn-success" onClick={() => handleApprove(order.id)}>Approve</button>
                )}
                {order.status === 'Approved' && (
                  <button className="btn-sm btn-primary" onClick={() => handleDispatch(order.id)}>Dispatch</button>
                )}
                {order.status === 'In Transit' && (
                  <button className="btn-sm btn-success" onClick={() => handleDeliver(order.id)}>Deliver</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Create New Order</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>✖</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Unit</label>
                <select value={newOrder.unit} onChange={(e) => setNewOrder({...newOrder, unit: e.target.value})}>
                  <option value="">Select Unit</option>
                  <option value="Alpha Company">Alpha Company</option>
                  <option value="Bravo Company">Bravo Company</option>
                  <option value="Charlie Company">Charlie Company</option>
                  <option value="Delta Company">Delta Company</option>
                  <option value="Echo Company">Echo Company</option>
                </select>
              </div>
              <div className="form-group">
                <label>Items Required</label>
                <input
                  type="text"
                  value={newOrder.items}
                  onChange={(e) => setNewOrder({...newOrder, items: e.target.value})}
                  placeholder="e.g., Rice, Dal, Oil"
                />
              </div>
              <div className="form-group">
                <label>Quantity</label>
                <input
                  type="text"
                  value={newOrder.quantity}
                  onChange={(e) => setNewOrder({...newOrder, quantity: e.target.value})}
                  placeholder="e.g., 100 rations"
                />
              </div>
              <div className="form-group">
                <label>Requested By</label>
                <input
                  type="text"
                  value={newOrder.requestedBy}
                  onChange={(e) => setNewOrder({...newOrder, requestedBy: e.target.value})}
                  placeholder="Enter name"
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn-primary" onClick={handleCreateOrder}>Create Order</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderManagement;
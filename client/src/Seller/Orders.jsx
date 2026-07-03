import { useEffect, useState } from 'react';
import api from '../api';
import Snavbar from './Snavbar';

const STATUS_OPTIONS = ['ontheway', 'delivered', 'cancelled'];

export default function Orders() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = () => {
    api.get('/seller/orders').then((res) => setOrders(res.data)).catch(() => {});
  };

  useEffect(() => { fetchOrders(); }, []);

  const updateStatus = async (id, status) => {
    await api.put(`/seller/orders/${id}/status`, { status });
    fetchOrders();
  };

  return (
    <div>
      <Snavbar />
      <h1 className="page-title">Orders</h1>
      <div className="container">
        {orders.map((o) => (
          <div key={o._id} style={{
            display: 'flex', gap: 20, alignItems: 'center',
            background: 'var(--cream-light)', border: '1px solid var(--border)',
            borderRadius: 8, padding: 16, marginBottom: 16
          }}>
            {o.itemImage && <img src={o.itemImage} alt={o.booktitle} style={{ width: 70, height: 90, objectFit: 'cover', borderRadius: 4 }} />}
            <div><p>Product Name</p><b>{o.booktitle}</b></div>
            <div><p>Order ID</p><b>{o._id}</b></div>
            <div><p>Customer Name</p><b>{o.userName}</b></div>
            <div><p>Address</p><b>{o.flatno}, {o.city} ({o.pincode}), {o.state}</b></div>
            <div><p>Booking Date</p><b>{o.BookingDate}</b></div>
            <div><p>Delivery By</p><b>{o.Delivery}</b></div>
            <div><p>Price</p><b>Rs {o.totalamount}</b></div>
            <div>
              <p>Status</p>
              <select value={o.status} onChange={(e) => updateStatus(o._id, e.target.value)}>
                {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
        ))}
        {orders.length === 0 && <p>No orders yet.</p>}
      </div>
    </div>
  );
}

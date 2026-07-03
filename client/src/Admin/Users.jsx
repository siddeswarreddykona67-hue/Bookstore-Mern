import { useEffect, useState } from 'react';
import api from '../api';
import Anavbar from './Anavbar';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', email: '' });
  const [ordersModal, setOrdersModal] = useState(null);
  const [orders, setOrders] = useState([]);

  const fetchUsers = () => {
    api.get('/admin/users').then((res) => setUsers(res.data)).catch(() => {});
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this user?')) return;
    await api.delete(`/admin/users/${id}`);
    fetchUsers();
  };

  const startEdit = (user) => {
    setEditing(user._id);
    setEditForm({ name: user.name, email: user.email });
  };

  const saveEdit = async (id) => {
    await api.put(`/admin/users/${id}`, editForm);
    setEditing(null);
    fetchUsers();
  };

  const viewOrders = async (user) => {
    setOrdersModal(user);
    const { data } = await api.get(`/admin/users/${user._id}/orders`);
    setOrders(data);
  };

  return (
    <div>
      <Anavbar />
      <h1 className="page-title">Users</h1>
      <div className="container">
        <table>
          <thead>
            <tr>
              <th>Sl/No</th><th>User ID</th><th>Name</th><th>Email</th><th>Operation</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={u._id}>
                <td>{i + 1}</td>
                <td>{u._id}</td>
                <td>
                  {editing === u._id
                    ? <input value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} />
                    : u.name}
                </td>
                <td>
                  {editing === u._id
                    ? <input value={editForm.email} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })} />
                    : u.email}
                </td>
                <td>
                  {editing === u._id ? (
                    <button className="icon-btn" onClick={() => saveEdit(u._id)}>💾</button>
                  ) : (
                    <button className="icon-btn" onClick={() => startEdit(u)}>✏️</button>
                  )}
                  <button className="icon-btn" onClick={() => handleDelete(u._id)}>🗑</button>
                  <button className="btn" style={{ marginTop: 0 }} onClick={() => viewOrders(u)}>View Orders</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {users.length === 0 && <p>No users found.</p>}
      </div>

      {ordersModal && (
        <div style={{
          position: 'fixed', inset: 0, background: 'rgba(30,20,10,0.85)',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <div style={{ background: 'var(--cream-light)', borderRadius: 10, padding: 30, maxWidth: 700, width: '90%' }}>
            <h2 style={{ textAlign: 'center' }}>User Orders</h2>
            {orders.map((o) => (
              <div key={o._id} style={{
                display: 'flex', gap: 20, alignItems: 'center', background: '#f1e2c6',
                borderRadius: 8, padding: 16, marginBottom: 12
              }}>
                {o.itemImage && <img src={o.itemImage} alt={o.booktitle} style={{ width: 70, height: 90, objectFit: 'cover' }} />}
                <div>
                  <p><b>Product:</b> {o.booktitle}</p>
                  <p>Order ID: {o._id}</p>
                </div>
                <div>
                  <p>Buyer: {o.userName}</p>
                  <p>Seller: {o.sellerName}</p>
                </div>
                <div style={{ flex: 1 }}>
                  <p>Address: {o.flatno}, {o.city} ({o.pincode}), {o.state}</p>
                </div>
                <div>
                  <p style={{ color: 'green', fontWeight: 700 }}>Price: Rs {o.totalamount}</p>
                  <p style={{ color: '#2255aa' }}>Status: {o.status}</p>
                </div>
              </div>
            ))}
            {orders.length === 0 && <p style={{ textAlign: 'center' }}>No orders for this user.</p>}
            <div style={{ textAlign: 'center' }}>
              <button className="btn danger" onClick={() => setOrdersModal(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

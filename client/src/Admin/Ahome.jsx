import { useEffect, useState } from 'react';
import api from '../api';
import Anavbar from './Anavbar';

export default function Ahome() {
  const [stats, setStats] = useState({ users: 0, sellers: 0, items: 0, orders: 0 });

  useEffect(() => {
    api.get('/admin/dashboard').then((res) => setStats(res.data)).catch(() => {});
  }, []);

  const bars = [
    { label: 'Users', value: stats.users, color: '#2b0e4d' },
    { label: 'Vendors', value: stats.sellers, color: '#00e5ff' },
    { label: 'Items', value: stats.items, color: '#1a1aff' },
    { label: 'Orders', value: stats.orders, color: '#ffa500' },
  ];
  const max = Math.max(1, ...bars.map((b) => b.value));

  return (
    <div>
      <Anavbar />
      <h1 className="page-title">Admin Dashboard</h1>
      <div className="container">
        <div className="stats-row">
          <div className="stat-card"><h3>USERS</h3><div className="val">{stats.users}</div></div>
          <div className="stat-card olive"><h3>Vendors</h3><div className="val">{stats.sellers}</div></div>
          <div className="stat-card"><h3>Items</h3><div className="val">{stats.items}</div></div>
          <div className="stat-card tan"><h3>Total Orders</h3><div className="val">{stats.orders}</div></div>
        </div>

        <div style={{
          display: 'flex', alignItems: 'flex-end', gap: 40, height: 260,
          justifyContent: 'center', padding: '20px 0'
        }}>
          {bars.map((b) => (
            <div key={b.label} style={{ textAlign: 'center' }}>
              <div style={{
                width: 60,
                height: `${(b.value / max) * 200 + 4}px`,
                background: b.color,
                borderRadius: '2px 2px 0 0'
              }} />
              <p style={{ marginTop: 8 }}>{b.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

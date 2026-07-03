import { useEffect, useState } from 'react';
import api from '../api';
import Snavbar from './Snavbar';

export default function Shome() {
  const [stats, setStats] = useState({ items: 0, orders: 0 });

  useEffect(() => {
    api.get('/seller/dashboard').then((res) => setStats(res.data)).catch(() => {});
  }, []);

  return (
    <div>
      <Snavbar />
      <h1 className="page-title">Seller Dashboard</h1>
      <div className="container">
        <div className="stats-row">
          <div className="stat-card">
            <h3>Items</h3>
            <div className="val">{stats.items}</div>
          </div>
          <div className="stat-card tan">
            <h3>Total Orders</h3>
            <div className="val">{stats.orders}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

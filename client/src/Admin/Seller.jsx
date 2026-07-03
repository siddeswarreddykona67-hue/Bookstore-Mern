import { useEffect, useState } from 'react';
import api from '../api';
import Anavbar from './Anavbar';

export default function Seller() {
  const [sellers, setSellers] = useState([]);

  const fetchSellers = () => {
    api.get('/admin/sellers').then((res) => setSellers(res.data)).catch(() => {});
  };

  useEffect(() => { fetchSellers(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this seller?')) return;
    await api.delete(`/admin/sellers/${id}`);
    fetchSellers();
  };

  return (
    <div>
      <Anavbar />
      <h1 className="page-title">Sellers</h1>
      <div className="container">
        <table>
          <thead>
            <tr><th>Sl/No</th><th>Seller ID</th><th>Name</th><th>Email</th><th>Operation</th></tr>
          </thead>
          <tbody>
            {sellers.map((s, i) => (
              <tr key={s._id}>
                <td>{i + 1}</td>
                <td>{s._id}</td>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>
                  <button className="icon-btn" onClick={() => handleDelete(s._id)}>🗑</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {sellers.length === 0 && <p>No sellers found.</p>}
      </div>
    </div>
  );
}

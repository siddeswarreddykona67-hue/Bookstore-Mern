import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import Snavbar from './Snavbar';

export default function Addbook() {
  const [form, setForm] = useState({ title: '', author: '', genre: '', price: '', description: '' });
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const data = new FormData();
      Object.entries(form).forEach(([k, v]) => data.append(k, v));
      if (file) data.append('itemImage', file);

      await api.post('/seller/books', data, { headers: { 'Content-Type': 'multipart/form-data' } });
      navigate('/seller/myproducts');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not add book');
    }
  };

  return (
    <div>
      <Snavbar />
      <div className="auth-card form-card">
        <h2>Add Book</h2>
        {error && <p style={{ color: 'crimson' }}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required style={{ marginBottom: 12 }} />
          <input name="author" placeholder="Author" value={form.author} onChange={handleChange} required style={{ marginBottom: 12 }} />
          <input name="genre" placeholder="Genre" value={form.genre} onChange={handleChange} style={{ marginBottom: 12 }} />
          <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} required style={{ marginBottom: 12 }} />
          <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} rows={3} style={{ marginBottom: 12 }} />
          <label>Item Image</label>
          <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} style={{ marginBottom: 12 }} />
          <button className="btn" type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { setAuth } from '../api';

export default function Alogin() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.post('/admin/login', form);
      setAuth('admin', data.token, data.admin);
      navigate('/admin/home');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="auth-card">
      <h2>Login to Admin Account</h2>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <label>Email address</label>
        <input name="email" type="email" placeholder="Enter your email" value={form.email} onChange={handleChange} required />
        <label>Password</label>
        <input name="password" type="password" placeholder="Enter your password" value={form.password} onChange={handleChange} required />
        <button className="btn" type="submit">Log in</button>
      </form>
      <p className="switch-link">Don't have an account? <Link to="/admin/signup">Signup</Link></p>
    </div>
  );
}

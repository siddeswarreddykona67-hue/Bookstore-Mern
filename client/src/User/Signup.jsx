import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { setAuth } from '../api';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await api.post('/user/signup', form);
      setAuth('user', data.token, data.user);
      navigate('/user/home');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <div className="auth-card">
      <h2>User Registration</h2>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <label>Email address</label>
        <input name="email" type="email" placeholder="Email address" value={form.email} onChange={handleChange} required />
        <label>Password</label>
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
        <button className="btn" type="submit">Signup</button>
      </form>
      <p className="switch-link">Already have an account? <Link to="/user/login">Login</Link></p>
    </div>
  );
}

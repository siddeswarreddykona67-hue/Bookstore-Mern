import { Link, useNavigate } from 'react-router-dom';
import { getProfile, logout } from '../api';

export default function Anavbar() {
  const navigate = useNavigate();
  const profile = getProfile('admin');

  const handleLogout = () => {
    logout('admin');
    navigate('/');
  };

  return (
    <nav className="navbar">
      <span className="brand">BookStore (Admin)</span>
      <div>
        <Link to="/admin/home">Home</Link>
        <Link to="/admin/users">Users</Link>
        <Link to="/admin/sellers">Sellers</Link>
        <Link to="/admin/items">Books</Link>
        <a href="#" onClick={handleLogout}>Logout</a>
        {profile && <span>({profile.name})</span>}
      </div>
    </nav>
  );
}

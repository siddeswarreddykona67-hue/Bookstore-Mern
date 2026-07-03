import { Link, useNavigate } from 'react-router-dom';
import { getProfile, logout } from '../api';

export default function Unavbar() {
  const navigate = useNavigate();
  const profile = getProfile('user');

  const handleLogout = () => {
    logout('user');
    navigate('/');
  };

  return (
    <nav className="navbar">
      <span className="brand">BookStore (User)</span>
      <div>
        <Link to="/user/home">Home</Link>
        <Link to="/user/products">Books</Link>
        <Link to="/user/wishlist">Wishlist</Link>
        <Link to="/user/myorders">My Orders</Link>
        <a href="#" onClick={handleLogout}>Logout</a>
        {profile && <span>({profile.name})</span>}
      </div>
    </nav>
  );
}

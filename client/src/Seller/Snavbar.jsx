import { Link, useNavigate } from 'react-router-dom';
import { getProfile, logout } from '../api';

export default function Snavbar() {
  const navigate = useNavigate();
  const profile = getProfile('seller');

  const handleLogout = () => {
    logout('seller');
    navigate('/');
  };

  return (
    <nav className="navbar">
      <span className="brand">BookStore (Seller)</span>
      <div>
        <Link to="/seller/home">Home</Link>
        <Link to="/seller/myproducts">My Products</Link>
        <Link to="/seller/addbook">Add Books</Link>
        <Link to="/seller/orders">Orders</Link>
        <a href="#" onClick={handleLogout}>Logout</a>
        {profile && <span>({profile.name})</span>}
      </div>
    </nav>
  );
}

import { Routes, Route } from 'react-router-dom';
import Home from './Components/Home';
import ProtectedRoute from './ProtectedRoute';

// User
import USignup from './User/Signup';
import ULogin from './User/Login';
import Uhome from './User/Uhome';
import Products from './User/Products';
import MyOrders from './User/MyOrders';
import Wishlist from './User/Wishlist';
import BookDetail from './User/BookDetail';

// Seller
import Ssignup from './Seller/Ssignup';
import Slogin from './Seller/Slogin';
import Shome from './Seller/Shome';
import MyProducts from './Seller/MyProducts';
import Addbook from './Seller/Addbook';
import Orders from './Seller/Orders';

// Admin
import Asignup from './Admin/Asignup';
import Alogin from './Admin/Alogin';
import Ahome from './Admin/Ahome';
import Users from './Admin/Users';
import SellerList from './Admin/Seller';
import Items from './Admin/items';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      {/* User routes */}
      <Route path="/user/signup" element={<USignup />} />
      <Route path="/user/login" element={<ULogin />} />
      <Route path="/user/home" element={<ProtectedRoute role="user"><Uhome /></ProtectedRoute>} />
      <Route path="/user/products" element={<ProtectedRoute role="user"><Products /></ProtectedRoute>} />
      <Route path="/user/wishlist" element={<ProtectedRoute role="user"><Wishlist /></ProtectedRoute>} />
      <Route path="/user/book/:bookId" element={<ProtectedRoute role="user"><BookDetail /></ProtectedRoute>} />
      <Route path="/user/myorders" element={<ProtectedRoute role="user"><MyOrders /></ProtectedRoute>} />

      {/* Seller routes */}
      <Route path="/seller/signup" element={<Ssignup />} />
      <Route path="/seller/login" element={<Slogin />} />
      <Route path="/seller/home" element={<ProtectedRoute role="seller"><Shome /></ProtectedRoute>} />
      <Route path="/seller/myproducts" element={<ProtectedRoute role="seller"><MyProducts /></ProtectedRoute>} />
      <Route path="/seller/addbook" element={<ProtectedRoute role="seller"><Addbook /></ProtectedRoute>} />
      <Route path="/seller/orders" element={<ProtectedRoute role="seller"><Orders /></ProtectedRoute>} />

      {/* Admin routes */}
      <Route path="/admin/signup" element={<Asignup />} />
      <Route path="/admin/login" element={<Alogin />} />
      <Route path="/admin/home" element={<ProtectedRoute role="admin"><Ahome /></ProtectedRoute>} />
      <Route path="/admin/users" element={<ProtectedRoute role="admin"><Users /></ProtectedRoute>} />
      <Route path="/admin/sellers" element={<ProtectedRoute role="admin"><SellerList /></ProtectedRoute>} />
      <Route path="/admin/items" element={<ProtectedRoute role="admin"><Items /></ProtectedRoute>} />

      <Route path="*" element={<Home />} />
    </Routes>
  );
}

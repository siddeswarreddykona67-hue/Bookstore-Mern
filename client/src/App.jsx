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
      <Route path="/user/home" element={<Uhome />} />
      <Route path="/user/products" element={ <Products /> } />
      <Route path="/user/wishlist" element={ <Wishlist /> } />
      <Route path="/user/book/:bookId" element={ <BookDetail /> } />
      <Route path="/user/myorders" element={ <MyOrders /> } />

      {/* Seller routes */}
      <Route path="/seller/signup" element={<Ssignup />} />
      <Route path="/seller/login" element={<Slogin />} />
      <Route path="/seller/home" element={ <Shome /> } />
      <Route path="/seller/myproducts" element={ <MyProducts /> } />
      <Route path="/seller/addbook" element={ <Addbook /> } />
      <Route path="/seller/orders" element={ <Orders /> } />

      {/* Admin routes */}
      <Route path="/admin/signup" element={<Asignup />} />
      <Route path="/admin/login" element={<Alogin />} />
      <Route path="/admin/home" element={ <Ahome /> } />
      <Route path="/admin/users" element={ <Users /> } />
      <Route path="/admin/sellers" element={ <SellerList /> } />
      <Route path="/admin/items" element={ <Items /> } />

      <Route path="*" element={<Home />} />
    </Routes>
  );
}

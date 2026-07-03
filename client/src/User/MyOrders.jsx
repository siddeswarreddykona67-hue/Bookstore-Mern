import { useEffect, useState } from 'react';
import api from '../api';
import Unavbar from './Unavbar';
import OrderItem from './OrderItem';

export default function MyOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get('/user/orders').then((res) => setOrders(res.data)).catch(() => {});
  }, []);

  return (
    <div>
      <Unavbar />
      <h1 className="page-title">My Orders</h1>
      <div className="container">
        {orders.map((o) => <OrderItem key={o._id} order={o} />)}
        {orders.length === 0 && <p>You haven't placed any orders yet.</p>}
      </div>
    </div>
  );
}

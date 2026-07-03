export default function OrderItem({ order }) {
  return (
    <div style={{
      display: 'flex', gap: 20, alignItems: 'center',
      background: 'var(--cream-light)', border: '1px solid var(--border)',
      borderRadius: 8, padding: 16, marginBottom: 16
    }}>
      {order.itemImage && (
        <img src={order.itemImage} alt={order.booktitle} style={{ width: 90, height: 110, objectFit: 'cover', borderRadius: 4 }} />
      )}
      <div style={{ flex: 1 }}>
        <p><b>Product:</b> {order.booktitle}</p>
        <p>Order ID: {order._id}</p>
      </div>
      <div style={{ flex: 1 }}>
        <p><b>Seller:</b> {order.sellerName || '-'}</p>
        <p><b>Address:</b> {order.flatno}, {order.city} ({order.pincode}), {order.state}</p>
      </div>
      <div>
        <p style={{ color: 'green', fontWeight: 700 }}>Price: Rs {order.totalamount}</p>
        <p style={{ color: '#8a4a1e', fontWeight: 700 }}>Status: {order.status}</p>
        <p style={{ fontSize: '0.85rem' }}>Delivery by: {order.Delivery}</p>
      </div>
    </div>
  );
}

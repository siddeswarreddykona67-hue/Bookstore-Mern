import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { addToWishlist, removeFromWishlist, isInWishlist } from '../api';

export default function Uitem({ book, onOrdered }) {
  const navigate = useNavigate();
  const [ordering, setOrdering] = useState(false);
  const [inWishlist, setInWishlist] = useState(isInWishlist(book._id));
  const [showForm, setShowForm] = useState(false);
  const [address, setAddress] = useState({ flatno: '', pincode: '', city: '', state: '' });

  const handleChange = (e) => setAddress({ ...address, [e.target.name]: e.target.value });

  const placeOrder = async (e) => {
    e.preventDefault();
    setOrdering(true);
    try {
      await api.post('/user/orders', { bookId: book._id, ...address });
      setShowForm(false);
      if (onOrdered) onOrdered();
      alert('Order placed successfully!');
    } catch (err) {
      alert(err.response?.data?.message || 'Order failed');
    } finally {
      setOrdering(false);
    }
  };

  const handleViewBook = () => {
    navigate(`/user/book/${book._id}`);
  };

  const toggleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(book._id);
      setInWishlist(false);
    } else {
      addToWishlist(book._id);
      setInWishlist(true);
    }
  };

  return (
    <div className="book-card">
      {book.itemImage && <img src={book.itemImage} alt={book.title} />}
      <h3>{book.title}</h3>
      <p><b>Author:</b> {book.author}</p>
      <p><b>Genre:</b> {book.genre}</p>
      <p className="price">Rs {book.price}</p>
      <p style={{ fontSize: '0.85rem' }}>{book.description}</p>

      <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
        <button
          onClick={handleViewBook}
          style={{
            flex: 1,
            padding: '8px 12px',
            background: '#8b6f47',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '0.9rem'
          }}
        >
          View
        </button>
        <button
          onClick={toggleWishlist}
          style={{
            flex: 1,
            padding: '8px 12px',
            background: inWishlist ? '#ff6b6b' : '#ccc',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '0.9rem'
          }}
        >
          {inWishlist ? '♥' : '♡'}
        </button>
      </div>

      {!showForm ? (
        <button className="btn" onClick={() => setShowForm(true)}>Order Book</button>
      ) : (
        <form onSubmit={placeOrder}>
          <input name="flatno" placeholder="Flat No." value={address.flatno} onChange={handleChange} required />
          <input name="pincode" placeholder="Pincode" value={address.pincode} onChange={handleChange} required />
          <input name="city" placeholder="City" value={address.city} onChange={handleChange} required />
          <input name="state" placeholder="State" value={address.state} onChange={handleChange} required />
          <button className="btn" type="submit" disabled={ordering}>
            {ordering ? 'Placing order...' : 'Confirm Order'}
          </button>
        </form>
      )}
    </div>
  );
}

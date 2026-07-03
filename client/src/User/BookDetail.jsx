import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api, { addToWishlist, removeFromWishlist, isInWishlist } from '../api';
import Unavbar from './Unavbar';

export default function BookDetail() {
  const { bookId } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [inWishlist, setInWishlist] = useState(false);
  const [ordering, setOrdering] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [address, setAddress] = useState({ flatno: '', pincode: '', city: '', state: '' });

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const { data } = await api.get('/user/books');
        const foundBook = data.find(b => b._id === bookId);
        setBook(foundBook);
        setInWishlist(isInWishlist(bookId));
      } catch (err) {
        console.error('Error fetching book:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [bookId]);

  const handleChange = (e) => setAddress({ ...address, [e.target.name]: e.target.value });

  const placeOrder = async (e) => {
    e.preventDefault();
    setOrdering(true);
    try {
      await api.post('/user/orders', { bookId: book._id, ...address });
      setShowForm(false);
      alert('Order placed successfully!');
      navigate('/user/myorders');
    } catch (err) {
      alert(err.response?.data?.message || 'Order failed');
    } finally {
      setOrdering(false);
    }
  };

  const toggleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(bookId);
      setInWishlist(false);
    } else {
      addToWishlist(bookId);
      setInWishlist(true);
    }
  };

  if (loading) return <div><Unavbar /><p style={{ textAlign: 'center', marginTop: 50 }}>Loading...</p></div>;
  if (!book) return <div><Unavbar /><p style={{ textAlign: 'center', marginTop: 50 }}>Book not found.</p></div>;

  return (
    <div>
      <Unavbar />
      <div className="container" style={{ marginTop: 40, maxWidth: 800 }}>
        <button onClick={() => navigate(-1)} style={{ marginBottom: 20, padding: '8px 16px', background: '#666', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>← Back</button>
        <div style={{ display: 'flex', gap: 40 }}>
          <div style={{ flex: 1 }}>
            {book.itemImage && <img src={book.itemImage} alt={book.title} style={{ maxWidth: '100%', borderRadius: '8px' }} />}
          </div>
          <div style={{ flex: 1 }}>
            <h1>{book.title}</h1>
            <p><b>Author:</b> {book.author}</p>
            <p><b>Genre:</b> {book.genre}</p>
            <p><b>Seller:</b> {book.seller}</p>
            <p className="price" style={{ fontSize: '1.8rem', color: '#666' }}>Rs {book.price}</p>
            <p><b>Description:</b></p>
            <p style={{ lineHeight: 1.6, color: '#555' }}>{book.description}</p>

            <div style={{ display: 'flex', gap: 12, marginTop: 30 }}>
              <button
                onClick={toggleWishlist}
                style={{
                  flex: 1,
                  padding: '12px 16px',
                  background: inWishlist ? '#ff6b6b' : '#ccc',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: 'bold'
                }}
              >
                {inWishlist ? '♥ Remove from Wishlist' : '♡ Add to Wishlist'}
              </button>
            </div>

            {!showForm ? (
              <button
                className="btn"
                onClick={() => setShowForm(true)}
                style={{ marginTop: 16, width: '100%' }}
              >
                Order Book
              </button>
            ) : (
              <form onSubmit={placeOrder} style={{ marginTop: 20 }}>
                <input name="flatno" placeholder="Flat No." value={address.flatno} onChange={handleChange} required style={{ marginBottom: 10, padding: '10px', width: '100%', border: '1px solid #ccc', borderRadius: '4px', boxSizing: 'border-box' }} />
                <input name="pincode" placeholder="Pincode" value={address.pincode} onChange={handleChange} required style={{ marginBottom: 10, padding: '10px', width: '100%', border: '1px solid #ccc', borderRadius: '4px', boxSizing: 'border-box' }} />
                <input name="city" placeholder="City" value={address.city} onChange={handleChange} required style={{ marginBottom: 10, padding: '10px', width: '100%', border: '1px solid #ccc', borderRadius: '4px', boxSizing: 'border-box' }} />
                <input name="state" placeholder="State" value={address.state} onChange={handleChange} required style={{ marginBottom: 10, padding: '10px', width: '100%', border: '1px solid #ccc', borderRadius: '4px', boxSizing: 'border-box' }} />
                <button className="btn" type="submit" disabled={ordering} style={{ width: '100%' }}>
                  {ordering ? 'Placing order...' : 'Confirm Order'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

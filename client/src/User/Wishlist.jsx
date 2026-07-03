import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { getWishlist, removeFromWishlist } from '../api';
import Unavbar from './Unavbar';

export default function Wishlist() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchWishlistBooks = async () => {
      try {
        const wishlistIds = getWishlist();
        if (wishlistIds.length === 0) {
          setBooks([]);
          setLoading(false);
          return;
        }
        const { data } = await api.get('/user/books');
        const wishlistBooks = data.filter(book => wishlistIds.includes(book._id));
        setBooks(wishlistBooks);
      } catch (err) {
        console.error('Error fetching wishlist books:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchWishlistBooks();
  }, []);

  const handleRemove = (bookId) => {
    removeFromWishlist(bookId);
    setBooks(books.filter(b => b._id !== bookId));
  };

  const handleViewBook = (bookId) => {
    navigate(`/user/book/${bookId}`);
  };

  if (loading) return <div><Unavbar /><p style={{ textAlign: 'center', marginTop: 50 }}>Loading...</p></div>;

  return (
    <div>
      <Unavbar />
      <h1 className="page-title">My Wishlist</h1>
      <div className="container">
        {books.length === 0 ? (
          <p>Your wishlist is empty.</p>
        ) : (
          <div className="book-grid">
            {books.map((b) => (
              <div className="book-card" key={b._id}>
                {b.itemImage && <img src={b.itemImage} alt={b.title} />}
                <h3>{b.title}</h3>
                <p><b>Author:</b> {b.author}</p>
                <p><b>Genre:</b> {b.genre}</p>
                <p className="price">Rs {b.price}</p>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn" onClick={() => handleViewBook(b._id)} style={{ flex: 1 }}>View</button>
                  <button
                    onClick={() => handleRemove(b._id)}
                    style={{
                      flex: 1,
                      padding: '8px 12px',
                      background: '#ff6b6b',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '0.9rem'
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

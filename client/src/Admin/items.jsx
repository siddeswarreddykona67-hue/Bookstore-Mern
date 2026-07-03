import { useEffect, useState } from 'react';
import api from '../api';
import Anavbar from './Anavbar';

export default function Items() {
  const [books, setBooks] = useState([]);

  const fetchBooks = () => {
    api.get('/admin/books').then((res) => setBooks(res.data)).catch(() => {});
  };

  useEffect(() => { fetchBooks(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Remove this book from the store?')) return;
    await api.delete(`/admin/books/${id}`);
    fetchBooks();
  };

  return (
    <div>
      <Anavbar />
      <h1 className="page-title">All Books</h1>
      <div className="container">
        <div className="book-grid">
          {books.map((b) => (
            <div className="book-card" key={b._id}>
              <button className="icon-btn" style={{ float: 'right', color: 'crimson' }} onClick={() => handleDelete(b._id)}>🗑</button>
              {b.itemImage && <img src={b.itemImage} alt={b.title} />}
              <h3>{b.title}</h3>
              <p><b>Author:</b> {b.author}</p>
              <p><b>Genre:</b> {b.genre}</p>
              <p className="price">Rs {b.price}</p>
              <p style={{ fontSize: '0.85rem' }}>Seller: {b.sellerName}</p>
            </div>
          ))}
        </div>
        {books.length === 0 && <p>No books in the store yet.</p>}
      </div>
    </div>
  );
}

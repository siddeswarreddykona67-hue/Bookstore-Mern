import { useEffect, useState } from 'react';
import api from '../api';
import Snavbar from './Snavbar';
import Book from './Book';

export default function MyProducts() {
  const [books, setBooks] = useState([]);

  const fetchBooks = () => {
    api.get('/seller/books').then((res) => setBooks(res.data)).catch(() => {});
  };

  useEffect(() => { fetchBooks(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this book?')) return;
    await api.delete(`/seller/books/${id}`);
    fetchBooks();
  };

  return (
    <div>
      <Snavbar />
      <h1 className="page-title">Books List</h1>
      <div className="container">
        <div className="book-grid">
          {books.map((b) => <Book key={b._id} book={b} onDelete={handleDelete} />)}
        </div>
        {books.length === 0 && <p>You haven't added any books yet.</p>}
      </div>
    </div>
  );
}

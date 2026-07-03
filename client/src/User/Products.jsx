import { useEffect, useState } from 'react';
import api from '../api';
import Unavbar from './Unavbar';
import Uitem from './Uitem';

export default function Products() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('');

  const fetchBooks = () => {
    api.get('/user/books', { params: { search, genre } }).then((res) => setBooks(res.data)).catch(() => {});
  };

  useEffect(() => { fetchBooks(); /* eslint-disable-next-line */ }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchBooks();
  };

  return (
    <div>
      <Unavbar />
      <h1 className="page-title">Browse Books</h1>
      <div className="container">
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
          <input placeholder="Search by title or author" value={search} onChange={(e) => setSearch(e.target.value)} />
          <input placeholder="Filter by genre" value={genre} onChange={(e) => setGenre(e.target.value)} />
          <button className="btn" type="submit" style={{ marginTop: 0 }}>Search</button>
        </form>

        <div className="book-grid">
          {books.map((b) => (
            <Uitem key={b._id} book={b} onOrdered={fetchBooks} />
          ))}
        </div>
        {books.length === 0 && <p>No books found.</p>}
      </div>
    </div>
  );
}

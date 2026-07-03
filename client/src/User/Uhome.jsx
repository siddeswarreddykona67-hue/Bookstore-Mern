import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import Unavbar from './Unavbar';

export default function Uhome() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    api.get('/user/books').then((res) => setBooks(res.data.slice(0, 4))).catch(() => {});
  }, []);

  return (
    <div>
      <Unavbar />
      <h1 className="page-title">Welcome to BookStore</h1>
      <div className="container">
        <h2>Featured Books</h2>
        <div className="book-grid">
          {books.map((b) => (
            <div className="book-card" key={b._id}>
              {b.itemImage && <img src={b.itemImage} alt={b.title} />}
              <h3>{b.title}</h3>
              <p>{b.author}</p>
              <p className="price">Rs {b.price}</p>
            </div>
          ))}
        </div>
        {books.length === 0 && <p>No books yet — check back soon!</p>}
        <p style={{ marginTop: 20 }}>
          <Link className="btn" to="/user/products">Browse all books</Link>
        </p>
      </div>
    </div>
  );
}

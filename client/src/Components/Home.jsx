import { Link } from 'react-router-dom';
import Footer from './Footer';

const categories = [
  { emoji: '📖', name: 'Fiction' },
  { emoji: '🔬', name: 'Science' },
  { emoji: '👤', name: 'Biographies' },
  { emoji: '🧒', name: "Children's Books" },
];

const bestSellers = [
  { id: 1, title: 'Rich Dad Poor Dad', author: 'Robert Kiyosaki', image: '📚', price: 399 },
  { id: 2, title: 'Think and Grow Rich', author: 'Napoleon Hill', image: '📖', price: 450 },
  { id: 3, title: "Don't Let Her Stay", author: 'Nicola Sanders', image: '📕', price: 550 },
  { id: 4, title: 'Killing the Witches', author: 'Bill O\'Reilly', image: '📗', price: 600 },
];

const topRecommendations = [
  { id: 5, title: 'Harry Potter', author: 'J.K. Rowling', image: '🪄', price: 750 },
  { id: 6, title: 'The Hobbit', author: 'J.R.R. Tolkien', image: '⚔️', price: 499 },
  { id: 7, title: 'Dune', author: 'Frank Herbert', image: '🏜️', price: 650 },
  { id: 8, title: 'Ender\'s Game', author: 'Orson Scott Card', image: '🎮', price: 500 },
];

export default function Home() {
  return (
    <div>
      <nav className="navbar">
        <span className="brand">📚 BookStore</span>
        <div className="role-links">
          <Link className="user" to="/user/login">User</Link>
          <Link className="seller" to="/seller/login">Seller</Link>
          <Link className="admin" to="/admin/login">Admin</Link>
        </div>
      </nav>

      <div className="hero">
        <h1>Your Gateway to Infinite Stories</h1>
        <p>
          Discover captivating books, connect with passionate sellers, and fuel your
          love for reading — only at BookStore.
        </p>
        <Link className="btn" to="/user/products">Start Exploring</Link>
      </div>

      <h2 className="page-title">Explore by Category</h2>
      <div className="category-grid">
        {categories.map((c) => (
          <div className="category-card" key={c.name}>
            <div style={{ fontSize: '2rem' }}>{c.emoji}</div>
            {c.name}
          </div>
        ))}
      </div>

      <h2 className="page-title">Best Sellers</h2>
      <div className="category-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
        {bestSellers.map((b) => (
          <div className="category-card" key={b.id} style={{ cursor: 'pointer' }}>
            <div style={{ fontSize: '3rem', marginBottom: 10 }}>{b.image}</div>
            <p style={{ fontWeight: 'bold', marginBottom: 5 }}>{b.title}</p>
            <p style={{ fontSize: '0.9rem', color: '#666' }}>{b.author}</p>
            <p style={{ color: '#8b6f47', fontWeight: 'bold' }}>Rs {b.price}</p>
          </div>
        ))}
      </div>

      <h2 className="page-title">Top Recommendations</h2>
      <div className="category-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
        {topRecommendations.map((b) => (
          <div className="category-card" key={b.id} style={{ cursor: 'pointer' }}>
            <div style={{ fontSize: '3rem', marginBottom: 10 }}>{b.image}</div>
            <p style={{ fontWeight: 'bold', marginBottom: 5 }}>{b.title}</p>
            <p style={{ fontSize: '0.9rem', color: '#666' }}>{b.author}</p>
            <p style={{ color: '#8b6f47', fontWeight: 'bold' }}>Rs {b.price}</p>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
}

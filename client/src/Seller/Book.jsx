export default function Book({ book, onDelete }) {
  return (
    <div className="book-card">
      <button className="icon-btn" style={{ float: 'right', color: 'crimson' }} onClick={() => onDelete(book._id)}>🗑</button>
      {book.itemImage && <img src={book.itemImage} alt={book.title} />}
      <h3>{book.title}</h3>
      <p><b>Author:</b> {book.author}</p>
      <p><b>Genre:</b> {book.genre}</p>
      <p className="price">Price: Rs {book.price}</p>
      <p style={{ fontSize: '0.85rem' }}><b>Description:</b> {book.description}</p>
    </div>
  );
}

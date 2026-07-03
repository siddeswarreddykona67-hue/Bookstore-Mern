export default function Footer() {
  return (
    <footer style={{ textAlign: 'center', padding: '24px', borderTop: '1px solid var(--border)' }}>
      <button className="btn">Contact Us</button>
      <p style={{ marginTop: '16px', fontSize: '0.85rem', color: '#6b5a44' }}>
        &copy; {new Date().getFullYear()} BookStore. All rights reserved.
      </p>
    </footer>
  );
}

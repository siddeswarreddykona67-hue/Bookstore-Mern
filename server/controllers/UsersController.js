const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/Users/User');
const Book = require('../models/Seller/Book');
const MyOrder = require('../models/Users/MyOrders');

const generateToken = (id, role) =>
  jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '7d' });

// @route POST /api/user/signup
exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'User already exists' });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed });
    const token = generateToken(user._id, 'user');
    res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route POST /api/user/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: 'Invalid credentials' });

    const token = generateToken(user._id, 'user');
    res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/user/books  (browse / search / filter)
exports.getBooks = async (req, res) => {
  try {
    const { search, genre } = req.query;
    const filter = {};
    if (genre) filter.genre = new RegExp(genre, 'i');
    if (search) {
      filter.$or = [
        { title: new RegExp(search, 'i') },
        { author: new RegExp(search, 'i') }
      ];
    }
    const books = await Book.find(filter);
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/user/books/:id
exports.getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route POST /api/user/orders  (place order / checkout)
exports.placeOrder = async (req, res) => {
  try {
    const { bookId, flatno, pincode, city, state } = req.body;
    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ message: 'Book not found' });

    const user = await User.findById(req.user.id);

    const order = await MyOrder.create({
      flatno, pincode, city, state,
      totalamount: String(book.price),
      booktitle: book.title,
      bookauthor: book.author,
      bookgenre: book.genre,
      itemImage: book.itemImage,
      description: book.description,
      userId: req.user.id,
      userName: user ? user.name : '',
      sellerId: book.sellerId,
      sellerName: book.sellerName
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/user/orders  (order history)
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await MyOrder.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

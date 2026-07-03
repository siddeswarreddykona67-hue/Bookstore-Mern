const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Seller = require('../models/Seller/Seller');
const Book = require('../models/Seller/Book');
const MyOrder = require('../models/Users/MyOrders');

const generateToken = (id, role) =>
  jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '7d' });

// @route POST /api/seller/signup
exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const exists = await Seller.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Seller already exists' });

    const hashed = await bcrypt.hash(password, 10);
    const seller = await Seller.create({ name, email, password: hashed });
    const token = generateToken(seller._id, 'seller');
    res.status(201).json({ token, seller: { id: seller._id, name: seller.name, email: seller.email } });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route POST /api/seller/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const seller = await Seller.findOne({ email });
    if (!seller) return res.status(400).json({ message: 'Invalid credentials' });

    const match = await bcrypt.compare(password, seller.password);
    if (!match) return res.status(400).json({ message: 'Invalid credentials' });

    const token = generateToken(seller._id, 'seller');
    res.json({ token, seller: { id: seller._id, name: seller.name, email: seller.email } });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/seller/dashboard
exports.getDashboardStats = async (req, res) => {
  try {
    const sellerId = req.user.id;
    const [items, orders] = await Promise.all([
      Book.countDocuments({ sellerId }),
      MyOrder.countDocuments({ sellerId })
    ]);
    res.json({ items, orders });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route POST /api/seller/books
exports.addBook = async (req, res) => {
  try {
    const { title, author, genre, price, description } = req.body;
    const seller = await Seller.findById(req.user.id);
    const itemImage = req.file ? `/uploads/${req.file.filename}` : '';

    const book = await Book.create({
      title, author, genre, price, description, itemImage,
      sellerId: req.user.id,
      sellerName: seller ? seller.name : ''
    });
    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/seller/books  (own books)
exports.getMyBooks = async (req, res) => {
  try {
    const books = await Book.find({ sellerId: req.user.id });
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route DELETE /api/seller/books/:id
exports.deleteBook = async (req, res) => {
  try {
    await Book.findOneAndDelete({ _id: req.params.id, sellerId: req.user.id });
    res.json({ message: 'Book deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/seller/orders
exports.getOrders = async (req, res) => {
  try {
    const orders = await MyOrder.find({ sellerId: req.user.id });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route PUT /api/seller/orders/:id/status
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await MyOrder.findOneAndUpdate(
      { _id: req.params.id, sellerId: req.user.id },
      { status },
      { new: true }
    );
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

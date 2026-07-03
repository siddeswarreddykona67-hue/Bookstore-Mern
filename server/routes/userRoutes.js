const express = require('express');
const router = express.Router();
const user = require('../controllers/UsersController');
const { protect, requireRole } = require('../middlewares/authMiddleware');

// Public
router.post('/signup', user.signup);
router.post('/login', user.login);
router.get('/books', user.getBooks);
router.get('/books/:id', user.getBookById);

// Protected (user only)
router.post('/orders', protect, requireRole('user'), user.placeOrder);
router.get('/orders', protect, requireRole('user'), user.getMyOrders);

module.exports = router;

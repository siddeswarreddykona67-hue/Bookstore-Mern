const express = require('express');
const router = express.Router();
const seller = require('../controllers/SellerControllers');
const { protect, requireRole } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/upload');

// Public
router.post('/signup', seller.signup);
router.post('/login', seller.login);

// Protected (seller only)
router.get('/dashboard', protect, requireRole('seller'), seller.getDashboardStats);

router.post('/books', protect, requireRole('seller'), upload.single('itemImage'), seller.addBook);
router.get('/books', protect, requireRole('seller'), seller.getMyBooks);
router.delete('/books/:id', protect, requireRole('seller'), seller.deleteBook);

router.get('/orders', protect, requireRole('seller'), seller.getOrders);
router.put('/orders/:id/status', protect, requireRole('seller'), seller.updateOrderStatus);

module.exports = router;

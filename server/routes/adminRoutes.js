const express = require('express');
const router = express.Router();
const admin = require('../controllers/AdminControllers');
const { protect, requireRole } = require('../middlewares/authMiddleware');

// Public
router.post('/signup', admin.signup);
router.post('/login', admin.login);

// Protected (admin only)
router.get('/dashboard', protect, requireRole('admin'), admin.getDashboardStats);

router.get('/users', protect, requireRole('admin'), admin.getAllUsers);
router.put('/users/:id', protect, requireRole('admin'), admin.updateUser);
router.delete('/users/:id', protect, requireRole('admin'), admin.deleteUser);
router.get('/users/:id/orders', protect, requireRole('admin'), admin.getUserOrders);

router.get('/sellers', protect, requireRole('admin'), admin.getAllSellers);
router.delete('/sellers/:id', protect, requireRole('admin'), admin.deleteSeller);

router.get('/orders', protect, requireRole('admin'), admin.getAllOrders);
router.delete('/orders/:id', protect, requireRole('admin'), admin.deleteOrder);

router.get('/books', protect, requireRole('admin'), admin.getAllBooks);
router.delete('/books/:id', protect, requireRole('admin'), admin.deleteBook);

module.exports = router;

const express = require('express');
const router = express.Router();
const {
  createOrder,
  verifyPayment,
  getMyOrders,
  getAllOrders,
} = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.route('/').post(protect, createOrder);
router.route('/verify').post(protect, verifyPayment);
router.route('/myorders').get(protect, getMyOrders);

// Admin route to get all orders
router.route('/').get(protect, authorize('admin'), getAllOrders);

module.exports = router;

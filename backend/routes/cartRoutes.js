const express = require('express');
const router = express.Router();
const {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
} = require('../controllers/cartController');
const { protect } = require('../middleware/authMiddleware');

// All cart routes are protected (require user to be logged in)
router.use(protect);

router.route('/').get(getCart).post(addToCart);
router.route('/:productId').put(updateCartItem).delete(removeFromCart);

module.exports = router;

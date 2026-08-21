const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

// Public routes
router.route('/').get(getProducts);
router.route('/:id').get(getProductById);

// Protected routes (Seller and Admin)
// Only users with role 'seller' or 'admin' can create products
router
  .route('/')
  .post(protect, authorize('seller', 'admin'), createProduct);

// Only users with role 'seller' or 'admin' can update/delete products
router
  .route('/:id')
  .put(protect, authorize('seller', 'admin'), updateProduct)
  .delete(protect, authorize('seller', 'admin'), deleteProduct);

module.exports = router;

const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUserProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);

// Protect the profile route so only logged-in users with a valid JWT can access it
router.route('/profile').get(protect, getUserProfile);

module.exports = router;

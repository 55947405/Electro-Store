const jwt = require('jsonwebtoken');

// Generate JWT Token
// The token payload contains the user's ID
// It is signed with our secret key and expires in 30 days
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

module.exports = generateToken;

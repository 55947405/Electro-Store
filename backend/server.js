require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const createDefaultAdmin = require('./utils/createDefaultAdmin');

// Connect to Database
connectDB().then(() => {
  // Initialize default admin after successful DB connection
  createDefaultAdmin();
});

const app = express();

// Middleware
app.use(cors()); // Allow Cross-Origin requests
app.use(express.json()); // Parse incoming JSON payloads

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');
const { errorHandler } = require('./middleware/errorMiddleware');

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);

// Basic Route for testing
app.get('/', (req, res) => {
  res.send('ElectroStore API is running...');
});

// Error Middleware (must be after routes)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});

const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Razorpay = require('razorpay');
const crypto = require('crypto');

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// @desc    Create new order & Razorpay order
// @route   POST /api/orders
// @access  Private
const createOrder = async (req, res, next) => {
  try {
    const { orderItems, totalAmount } = req.body;

    if (orderItems && orderItems.length === 0) {
      res.status(400);
      throw new Error('No order items');
    }

    // 1. Create Order in Database (Status: pending)
    const order = new Order({
      user: req.user._id,
      products: orderItems, // Array of { product: productId, quantity: 1, price: 100 }
      totalAmount,
      paymentStatus: 'pending',
    });

    const createdOrder = await order.save();

    // 2. Create Razorpay Order
    const options = {
      amount: Math.round(totalAmount * 100), // amount in the smallest currency unit (paise)
      currency: 'INR',
      receipt: `receipt_order_${createdOrder._id}`,
    };

    const razorpayOrder = await razorpay.orders.create(options);

    // 3. Update Order with Razorpay Order ID
    createdOrder.razorpayOrderId = razorpayOrder.id;
    await createdOrder.save();

    // 4. Send response to frontend to open checkout modal
    res.status(201).json({
      orderId: createdOrder._id,
      razorpayOrderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Verify Razorpay payment
// @route   POST /api/orders/verify
// @access  Private
const verifyPayment = async (req, res, next) => {
  try {
    const { razorpayOrderId, razorpayPaymentId, razorpaySignature, orderId } =
      req.body;

    // 1. Mathematically verify the signature
    const body = razorpayOrderId + '|' + razorpayPaymentId;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest('hex');

    const isAuthentic = expectedSignature === razorpaySignature;

    if (isAuthentic) {
      // 2. Payment is successful, update Order in database
      const order = await Order.findById(orderId);
      
      if (order) {
        order.paymentStatus = 'completed';
        order.razorpayPaymentId = razorpayPaymentId;
        await order.save();

        // 3. Clear user's cart after successful order
        await Cart.findOneAndUpdate(
          { user: req.user._id },
          { products: [] }
        );

        res.json({ message: 'Payment verified successfully', order });
      } else {
        res.status(404);
        throw new Error('Order not found');
      }
    } else {
      res.status(400);
      throw new Error('Payment verification failed');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate('products.product', 'title image').sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all orders (Admin only)
// @route   GET /api/orders
// @access  Private/Admin
const getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({}).populate('user', 'id name email').sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  verifyPayment,
  getMyOrders,
  getAllOrders,
};

const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// POST /api/orders — place a new order
router.post('/', async (req, res) => {
  try {
    const { name, phone, address, product } = req.body;

    // Server-side validation
    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, error: 'Please enter your full name.' });
    }
    if (!phone || !phone.trim()) {
      return res.status(400).json({ success: false, error: 'Please enter your phone number.' });
    }
    if (!address || !address.trim()) {
      return res.status(400).json({ success: false, error: 'Please enter your delivery address.' });
    }

    const order = new Order({ name, phone, address, product });
    await order.save();

    res.status(201).json({
      success: true,
      message: 'Order placed successfully!',
      orderId: order._id,
    });
  } catch (err) {
    console.error('Order error:', err.message);
    res.status(500).json({ success: false, error: 'Server error. Please try again.' });
  }
});

// GET /api/orders — view all orders (admin use)
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json({ success: true, count: orders.length, orders });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error.' });
  }
});

// GET /api/orders/:id — view a single order
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ success: false, error: 'Order not found.' });
    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error.' });
  }
});

module.exports = router;

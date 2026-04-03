const express = require('express');
const { User, Payment } = require('../models');
const jwt = require('jsonwebtoken');

const router = express.Router();

const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.userId = decoded.id;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Get pricing tiers
router.get('/tiers', (req, res) => {
  res.json({
    tiers: [
      {
        id: 'free',
        name: 'Free Trial',
        price: 0,
        videos: 1,
        description: 'Test with one video upload'
      },
      {
        id: 'pro',
        name: 'Professional',
        price: 50,
        videos: 50,
        description: 'Analyze up to 50 videos per month'
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        price: 200,
        videos: 500,
        description: 'Unlimited analysis and priority support'
      }
    ]
  });
});

// Create PayPal payment (placeholder for client-side integration)
router.post('/create-order', verifyToken, async (req, res) => {
  try {
    const { tier } = req.body;
    
    const tiers = {
      pro: { price: 50, videos: 50 },
      enterprise: { price: 200, videos: 500 }
    };

    if (!tiers[tier]) {
      return res.status(400).json({ error: 'Invalid tier' });
    }

    // In production, this would create a PayPal order
    // For now, return order details for client-side PayPal integration
    res.json({
      order_id: `order_${Date.now()}`,
      amount: tiers[tier].price,
      currency: 'USD',
      tier: tier,
      videos_included: tiers[tier].videos
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Capture PayPal payment
router.post('/capture-order', verifyToken, async (req, res) => {
  try {
    const { order_id, tier } = req.body;
    const user = await User.findByPk(req.userId);

    const tiers = {
      pro: { price: 50, videos: 50 },
      enterprise: { price: 200, videos: 500 }
    };

    if (!tiers[tier]) {
      return res.status(400).json({ error: 'Invalid tier' });
    }

    // Create payment record
    const payment = await Payment.create({
      user_id: req.userId,
      amount: tiers[tier].price,
      currency: 'USD',
      payment_method: 'paypal',
      transaction_id: order_id,
      status: 'completed'
    });

    // Update user subscription
    await user.update({
      subscription_tier: tier,
      videos_uploaded: 0 // Reset counter for new tier
    });

    res.json({
      success: true,
      message: 'Payment successful',
      user: { subscription_tier: user.subscription_tier }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user's payment history
router.get('/history', verifyToken, async (req, res) => {
  try {
    const payments = await Payment.findAll({
      where: { user_id: req.userId },
      order: [['created_at', 'DESC']]
    });

    res.json(payments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

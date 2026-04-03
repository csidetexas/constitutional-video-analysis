const express = require('express');
const { User, Video, Violation, Payment } = require('../models');
const jwt = require('jsonwebtoken');

const router = express.Router();

const verifyAdmin = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    // In production, check if user is admin
    req.userId = decoded.id;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Get system statistics
router.get('/stats', verifyAdmin, async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalVideos = await Video.count();
    const totalViolations = await Violation.count();
    const totalRevenue = await Payment.sum('amount', { where: { status: 'completed' } });

    res.json({
      total_users: totalUsers,
      total_videos: totalVideos,
      total_violations: totalViolations,
      total_revenue: totalRevenue || 0
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all users
router.get('/users', verifyAdmin, async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['password'] }
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all violations
router.get('/violations', verifyAdmin, async (req, res) => {
  try {
    const violations = await Violation.findAll({
      include: [{ model: Video }]
    });
    res.json(violations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

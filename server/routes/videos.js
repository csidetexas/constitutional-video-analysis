const express = require('express');
const { Video, Violation, User } = require('../models');
const { analyzeVideo } = require('../utils/ruleEngine');
const jwt = require('jsonwebtoken');

const router = express.Router();

// Middleware to verify JWT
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

// Get user's videos
router.get('/', verifyToken, async (req, res) => {
  try {
    const videos = await Video.findAll({ where: { user_id: req.userId } });
    res.json(videos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Upload video
router.post('/upload', verifyToken, async (req, res) => {
  try {
    const user = await User.findByPk(req.userId);
    
    // Check subscription limits
    if (user.subscription_tier === 'free' && user.trial_used) {
      return res.status(403).json({ error: 'Free trial limit reached. Please upgrade.' });
    }

    const { filename, duration } = req.body;
    
    const video = await Video.create({
      user_id: req.userId,
      filename,
      duration,
      status: 'pending'
    });

    // Mark trial as used if free tier
    if (user.subscription_tier === 'free' && !user.trial_used) {
      await user.update({ trial_used: true });
    }

    // Simulate analysis (in production, this would be async)
    const violations = analyzeVideo('', ['handcuffs', 'searching']);
    
    for (const violation of violations) {
      await Violation.create({
        video_id: video.id,
        amendment: violation.amendment,
        violation_type: violation.clause_id,
        confidence: violation.confidence,
        description: violation.clause_name,
        remedy_suggestion: violation.remedy,
        timestamp_start: Math.random() * duration,
        timestamp_end: Math.random() * duration
      });
    }

    await video.update({ status: 'completed' });

    res.json({ video, violations });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get video details with violations
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const video = await Video.findOne({
      where: { id: req.params.id, user_id: req.userId },
      include: [Violation]
    });

    if (!video) {
      return res.status(404).json({ error: 'Video not found' });
    }

    res.json(video);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

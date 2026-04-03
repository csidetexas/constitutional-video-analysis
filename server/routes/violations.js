const express = require('express');
const { Violation, Video } = require('../models');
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

// Get violations for a video
router.get('/video/:videoId', verifyToken, async (req, res) => {
  try {
    const video = await Video.findOne({
      where: { id: req.params.videoId, user_id: req.userId }
    });

    if (!video) {
      return res.status(404).json({ error: 'Video not found' });
    }

    const violations = await Violation.findAll({
      where: { video_id: req.params.videoId }
    });

    res.json(violations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update violation review status
router.patch('/:id', verifyToken, async (req, res) => {
  try {
    const { reviewed } = req.body;
    const violation = await Violation.findByPk(req.params.id);

    if (!violation) {
      return res.status(404).json({ error: 'Violation not found' });
    }

    await violation.update({ reviewed });
    res.json(violation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get statistics
router.get('/stats/summary', verifyToken, async (req, res) => {
  try {
    const violations = await Violation.findAll({
      include: [{
        model: Video,
        where: { user_id: req.userId },
        attributes: []
      }]
    });

    const stats = {
      total_violations: violations.length,
      by_amendment: {},
      by_status: { reviewed: 0, flagged: 0 }
    };

    violations.forEach(v => {
      stats.by_amendment[v.amendment] = (stats.by_amendment[v.amendment] || 0) + 1;
      if (v.reviewed) stats.by_status.reviewed++;
      else stats.by_status.flagged++;
    });

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const Message = require('../models/Message');

// Get chat history
router.get('/:room', authMiddleware, async (req, res) => {
  const room = req.params.room;
  const messages = await Message.find({ to: room }).sort({ timestamp: 1 });
  res.json(messages);
});

module.exports = router;

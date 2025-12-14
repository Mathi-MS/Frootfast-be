const express = require('express');
const router = express.Router();
const { createEvent, getEvents } = require('../controllers/EventController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/event', createEvent);
router.get('/event', authMiddleware, getEvents);

module.exports = router;

      
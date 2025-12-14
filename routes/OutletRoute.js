const express = require('express');
const router = express.Router();
const { createOutlet, getOutlets, getOutletById, updateOutlet, deleteOutlet } = require('../controllers/OutletController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/outlet', authMiddleware, createOutlet);
router.get('/outlet', authMiddleware, getOutlets);
router.get('/outlet/:id', authMiddleware, getOutletById);
router.put('/outlet/:id', authMiddleware, updateOutlet);
router.delete('/outlet/:id', authMiddleware, deleteOutlet);

module.exports = router;
const express = require('express');
const router = express.Router();
const { register, login, logout, getUser, getUserById, updateUser , deleteUser } = require('../controllers/UserController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/register', authMiddleware, register);
router.post('/login', login);
router.post('/logout', logout);

router.get('/user', authMiddleware, getUser);
router.get('/user/:id', authMiddleware, getUserById);
router.put('/user/:id', authMiddleware, updateUser);
router.delete('/user/:id', authMiddleware, deleteUser);

module.exports = router;
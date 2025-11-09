const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const authController = require('../controllers/authController');
const { verifyToken } = require('../middleware/authMiddleware');

// POST /api/auth/register
router.post(
  '/register',
  [
    body('name').isLength({ min: 2 }).withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  ],
  authController.register
);

// POST /api/auth/login
router.post('/login', [body('email').isEmail(), body('password').exists()], authController.login);

// GET /api/auth/profile
router.get('/profile', verifyToken, authController.getProfile);

// PUT /api/auth/profile
router.put('/profile', verifyToken, authController.updateProfile);

module.exports = router;

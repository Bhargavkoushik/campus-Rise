const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const opportunityController = require('../controllers/opportunityController');
const { verifyToken, requireAdmin } = require('../middleware/authMiddleware');

// Public listing with filters
router.get('/', opportunityController.list);

// Public get details
router.get('/:id', opportunityController.getById);

// Admin create
router.post(
  '/',
  verifyToken,
  requireAdmin,
  [body('title').notEmpty(), body('company').notEmpty()],
  opportunityController.create
);

// Admin update
router.put('/:id', verifyToken, requireAdmin, opportunityController.update);

// Admin delete
router.delete('/:id', verifyToken, requireAdmin, opportunityController.remove);

module.exports = router;

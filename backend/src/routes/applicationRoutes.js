const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const applicationController = require('../controllers/applicationController');
const { verifyToken, requireAdmin } = require('../middleware/authMiddleware');

// Student applies
router.post(
  '/',
  verifyToken,
  [body('opportunityId').notEmpty().withMessage('opportunityId is required')],
  applicationController.create
);

// List applications (student sees own, admin sees all)
router.get('/', verifyToken, applicationController.list);

// Get single application (owner or admin)
router.get('/:id', verifyToken, applicationController.getById);

// Admin updates status
router.put('/:id/status', verifyToken, requireAdmin, [body('status').notEmpty()], applicationController.updateStatus);

module.exports = router;

const { validationResult } = require('express-validator');
const Application = require('../models/Application');
const Opportunity = require('../models/Opportunity');
const User = require('../models/User');

// POST /api/applications - student applies
exports.create = async (req, res) => {
  try {
    // only students can apply (admins should use admin interfaces)
    if (!req.user || req.user.role !== 'student') return res.status(403).json({ message: 'Only students can apply' });

    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { opportunityId, resumeUrl, coverLetter } = req.body;
    if (!opportunityId) return res.status(400).json({ message: 'opportunityId is required' });

    const opportunity = await Opportunity.findById(opportunityId);
    if (!opportunity || !opportunity.isActive) return res.status(404).json({ message: 'Opportunity not found or inactive' });

    // prevent duplicate application
    const existing = await Application.findOne({ applicant: req.user.id, opportunity: opportunityId });
    if (existing) return res.status(400).json({ message: 'You have already applied to this opportunity' });

    const application = new Application({
      applicant: req.user.id,
      opportunity: opportunityId,
      resumeUrl,
      coverLetter,
      statusHistory: [{ status: 'applied', changedBy: req.user.id }],
    });

    await application.save();
    return res.status(201).json({ application });
  } catch (err) {
    console.error('application create error', err.message);
    // handle unique index duplicate key
    if (err.code === 11000) return res.status(400).json({ message: 'Duplicate application' });
    return res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/applications - student (own) or admin (all)
exports.list = async (req, res) => {
  try {
    const { page = 1, limit = 20, status, opportunityId, userId } = req.query;
  const skip = (Math.max(1, page) - 1) * limit;
    const query = {};

    if (req.user.role === 'student') {
      query.applicant = req.user.id;
    } else if (req.user.role === 'admin') {
      if (status) query.status = status;
      if (opportunityId) query.opportunity = opportunityId;
      if (userId) query.applicant = userId;
    } else {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    const [items, total] = await Promise.all([
      Application.find(query).populate('applicant', 'name email').populate('opportunity', 'title company').sort({ createdAt: -1 }).skip(skip).limit(Number.parseInt(limit, 10)),
      Application.countDocuments(query),
    ]);

    return res.json({ items, total, page: Number.parseInt(page, 10), limit: Number.parseInt(limit, 10) });
  } catch (err) {
    console.error('application list error', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/applications/:id - allow owner or admin
exports.getById = async (req, res) => {
  try {
    const app = await Application.findById(req.params.id).populate('applicant', 'name email').populate('opportunity', 'title company');
    if (!app) return res.status(404).json({ message: 'Application not found' });
    if (req.user.role !== 'admin' && String(app.applicant._id) !== String(req.user.id)) return res.status(403).json({ message: 'Forbidden' });
    return res.json({ application: app });
  } catch (err) {
    console.error('application getById error', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
};

// PUT /api/applications/:id/status - admin updates status
exports.updateStatus = async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'admin') return res.status(403).json({ message: 'Admin only' });
    const { status, note } = req.body;
    if (!status) return res.status(400).json({ message: 'status is required' });
    const allowed = ['applied', 'under_review', 'accepted', 'rejected'];
    if (!allowed.includes(status)) return res.status(400).json({ message: 'Invalid status' });

    const app = await Application.findById(req.params.id);
    if (!app) return res.status(404).json({ message: 'Application not found' });

    app.status = status;
    app.statusHistory.push({ status, changedBy: req.user.id, note });
    await app.save();

  // Optional: send email notification to applicant (not implemented here)

    return res.json({ application: app });
  } catch (err) {
    console.error('application updateStatus error', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
};

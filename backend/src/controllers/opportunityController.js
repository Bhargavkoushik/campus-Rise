const Opportunity = require('../models/Opportunity');
const { validationResult } = require('express-validator');

// GET /api/opportunities
// supports filters: type, category, location, search
exports.list = async (req, res) => {
  try {
    const { type, category, location, search, page = 1, limit = 20 } = req.query;
    const query = { isActive: true };
    if (type) query.type = type;
    if (category) query.category = category;
    if (location) query.location = location;
    if (search) query.$or = [{ title: new RegExp(search, 'i') }, { company: new RegExp(search, 'i') }, { description: new RegExp(search, 'i') }];

    const skip = (Math.max(1, page) - 1) * limit;
    const [items, total] = await Promise.all([
      Opportunity.find(query).sort({ createdAt: -1 }).skip(skip).limit(Number.parseInt(limit, 10)),
      Opportunity.countDocuments(query),
    ]);
    return res.json({ items, total, page: Number.parseInt(page, 10), limit: Number.parseInt(limit, 10) });
  } catch (err) {
    console.error('opportunity list error', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
};

// POST /api/opportunities (admin)
exports.create = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const data = req.body;
    data.postedBy = req.user.id;
    const op = new Opportunity(data);
    await op.save();
    return res.status(201).json({ opportunity: op });
  } catch (err) {
    console.error('opportunity create error', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/opportunities/:id
exports.getById = async (req, res) => {
  try {
    const op = await Opportunity.findById(req.params.id);
    if (!op) return res.status(404).json({ message: 'Opportunity not found' });
    return res.json({ opportunity: op });
  } catch (err) {
    console.error('opportunity getById error', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
};

// PUT /api/opportunities/:id (admin)
exports.update = async (req, res) => {
  try {
    const updates = req.body;
    const op = await Opportunity.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!op) return res.status(404).json({ message: 'Opportunity not found' });
    return res.json({ opportunity: op });
  } catch (err) {
    console.error('opportunity update error', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
};

// DELETE /api/opportunities/:id (admin)
exports.remove = async (req, res) => {
  try {
    const op = await Opportunity.findByIdAndDelete(req.params.id);
    if (!op) return res.status(404).json({ message: 'Opportunity not found' });
    return res.json({ message: 'Opportunity deleted' });
  } catch (err) {
    console.error('opportunity delete error', err.message);
    return res.status(500).json({ message: 'Server error' });
  }
};

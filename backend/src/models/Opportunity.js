const mongoose = require('mongoose');

const OpportunitySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    type: { type: String, enum: ['full-time', 'part-time', 'internship', 'contract'], default: 'internship' },
    category: { type: String, trim: true },
    location: { type: String, trim: true },
    description: { type: String },
    requirements: { type: [String], default: [] },
    applyUrl: { type: String },
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    deadline: { type: Date },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Opportunity', OpportunitySchema);

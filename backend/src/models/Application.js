const mongoose = require('mongoose');

const StatusEnum = ['applied', 'under_review', 'accepted', 'rejected'];

const StatusHistorySchema = new mongoose.Schema(
  {
    status: { type: String, enum: StatusEnum, required: true },
    changedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    note: { type: String },
    changedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const ApplicationSchema = new mongoose.Schema(
  {
    applicant: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    opportunity: { type: mongoose.Schema.Types.ObjectId, ref: 'Opportunity', required: true },
    status: { type: String, enum: StatusEnum, default: 'applied' },
    resumeUrl: { type: String },
    coverLetter: { type: String },
    statusHistory: { type: [StatusHistorySchema], default: [] },
    notes: { type: String },
  },
  { timestamps: true }
);

// Prevent duplicate application by same user for same opportunity (unique compound index)
ApplicationSchema.index({ applicant: 1, opportunity: 1 }, { unique: true });

module.exports = mongoose.model('Application', ApplicationSchema);

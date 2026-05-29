import mongoose from 'mongoose';

const sosAlertSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: {
      type: String,
      enum: ['manual', 'auto_detection', 'voice', 'offline'],
      default: 'manual',
    },
    status: {
      type: String,
      enum: ['active', 'resolved', 'cancelled'],
      default: 'active',
    },
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    address: { type: String, default: '' },
    severity: { type: String, enum: ['minor', 'moderate', 'severe', 'critical', 'unknown'], default: 'unknown' },
    shareToken: { type: String, unique: true, sparse: true },
    notifiedContacts: [{ name: String, phone: String, notifiedAt: Date }],
    responseTimeMs: { type: Number },
    resolvedAt: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model('SOSAlert', sosAlertSchema);

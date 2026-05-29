import mongoose from 'mongoose';

const aiAnalysisSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    imageUrl: { type: String, default: '' },
    severity: {
      type: String,
      enum: ['minor', 'moderate', 'severe', 'critical'],
      required: true,
    },
    confidence: { type: Number, required: true },
    recommendation: { type: String, required: true },
    factors: [{ label: String, score: Number }],
    simulated: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('AIAnalysis', aiAnalysisSchema);

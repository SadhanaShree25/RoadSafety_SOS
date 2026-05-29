import mongoose from 'mongoose';

const locationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    sosAlertId: { type: mongoose.Schema.Types.ObjectId, ref: 'SOSAlert' },
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    accuracy: { type: Number },
    speed: { type: Number },
    heading: { type: Number },
  },
  { timestamps: true }
);

locationSchema.index({ userId: 1, createdAt: -1 });
locationSchema.index({ sosAlertId: 1, createdAt: -1 });

export default mongoose.model('Location', locationSchema);

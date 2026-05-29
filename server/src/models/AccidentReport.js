import mongoose from 'mongoose';

const accidentReportSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    sosAlertId: { type: mongoose.Schema.Types.ObjectId, ref: 'SOSAlert' },
    detectionSource: {
      type: String,
      enum: ['accelerometer', 'gyroscope', 'speed_drop', 'impact', 'simulation', 'manual'],
      default: 'simulation',
    },
    speedBefore: { type: Number },
    speedAfter: { type: Number },
    impactForce: { type: Number },
    cancelled: { type: Boolean, default: false },
    autoTriggered: { type: Boolean, default: false },
    latitude: { type: Number },
    longitude: { type: Number },
  },
  { timestamps: true }
);

export default mongoose.model('AccidentReport', accidentReportSchema);

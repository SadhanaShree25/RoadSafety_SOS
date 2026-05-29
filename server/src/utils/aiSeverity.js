/**
 * Simulated AI severity analyzer for hackathon demo.
 * Production would use TensorFlow/OpenCV via ai-service/predict.py
 */

const SEVERITY_LEVELS = ['minor', 'moderate', 'severe', 'critical'];

const RECOMMENDATIONS = {
  minor: 'Monitor victim for 30 minutes. No immediate ambulance required unless symptoms worsen.',
  moderate: 'Call ambulance within 15 minutes. Apply first aid and keep victim still.',
  severe: 'Immediate ambulance required. Do not move victim unless in immediate danger.',
  critical: 'Critical injury risk detected. Immediate ambulance and trauma centre required. Call 112/108 now.',
};

function hashString(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h << 5) - h + str.charCodeAt(i);
  return Math.abs(h);
}

export function analyzeAccidentImage(buffer, filename = '') {
  const size = buffer?.length || 0;
  const seed = hashString(filename + size.toString());
  const rand = (seed % 1000) / 1000;

  let severity;
  let confidence;

  if (size < 5000) {
    severity = 'minor';
    confidence = 72 + (seed % 15);
  } else if (rand < 0.25) {
    severity = 'minor';
    confidence = 78 + (seed % 12);
  } else if (rand < 0.5) {
    severity = 'moderate';
    confidence = 81 + (seed % 10);
  } else if (rand < 0.8) {
    severity = 'severe';
    confidence = 85 + (seed % 10);
  } else {
    severity = 'critical';
    confidence = 88 + (seed % 8);
  }

  const factors = [
    { label: 'Vehicle damage extent', score: Math.min(95, 40 + (seed % 55)) },
    { label: 'Visible injury indicators', score: Math.min(98, 35 + ((seed * 3) % 60)) },
    { label: 'Scene chaos / debris', score: Math.min(90, 30 + ((seed * 7) % 55)) },
    { label: 'Blood / trauma signals', score: severity === 'critical' ? 85 + (seed % 12) : 20 + (seed % 40) },
  ];

  return {
    severity,
    confidence: Math.min(99, confidence),
    recommendation: RECOMMENDATIONS[severity],
    factors,
    simulated: true,
    modelVersion: 'roadsos-sim-v1.0',
  };
}

export function simulateAccidentDetection({ speedBefore, speedAfter, accelX, accelY, gyroZ, impactForce }) {
  const speedDrop = (speedBefore || 60) - (speedAfter || 0);
  const impact = impactForce || Math.sqrt((accelX || 0) ** 2 + (accelY || 0) ** 2) * 10;
  const gyroSpike = Math.abs(gyroZ || 0);

  const detected =
    speedDrop > 40 ||
    impact > 25 ||
    gyroSpike > 180 ||
    (speedAfter !== undefined && speedAfter < 5 && speedBefore > 30);

  return {
    detected,
    confidence: detected ? Math.min(97, 70 + impact * 0.5 + speedDrop * 0.3) : 12,
    reason: detected
      ? speedDrop > 40
        ? 'Sudden speed drop detected'
        : impact > 25
          ? 'Sudden impact detected'
          : 'Abnormal motion pattern detected'
      : 'No accident pattern detected',
    metrics: { speedDrop, impact, gyroSpike },
  };
}

export { SEVERITY_LEVELS, RECOMMENDATIONS };

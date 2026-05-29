"""
RoadSoS AI - Severity prediction module (optional Python service)
For hackathon: main logic runs in Node (aiSeverity.js). This script demonstrates
TensorFlow/OpenCV integration path for production.

Usage: python predict.py <image_path>
"""

import sys
import json
import random

SEVERITIES = ["minor", "moderate", "severe", "critical"]
RECOMMENDATIONS = {
    "minor": "Monitor victim. No immediate ambulance unless symptoms worsen.",
    "moderate": "Call ambulance within 15 minutes. Apply first aid.",
    "severe": "Immediate ambulance required. Keep victim still.",
    "critical": "Critical injury risk. Call 108/112 immediately.",
}


def predict(image_path: str) -> dict:
    # Simulated inference — replace with tf.keras model + OpenCV preprocessing
    seed = hash(image_path) % 1000
    idx = seed % 4 if seed > 200 else min(3, seed // 50)
    severity = SEVERITIES[idx]
    confidence = 75 + (seed % 20)
    return {
        "severity": severity,
        "confidence": min(99, confidence),
        "recommendation": RECOMMENDATIONS[severity],
        "simulated": True,
        "model": "roadsos-tf-demo",
    }


if __name__ == "__main__":
    path = sys.argv[1] if len(sys.argv) > 1 else "demo.jpg"
    print(json.dumps(predict(path), indent=2))

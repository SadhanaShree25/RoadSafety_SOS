# Database Schema

## Users

```js
{
  name: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  bloodGroup: String,
  medicalNotes: String,
  language: 'en' | 'ta',
  darkMode: Boolean,
  emergencyContacts: [ObjectId]
}
```

## EmergencyContacts

```js
{
  userId: ObjectId,
  name: String,
  phone: String,
  relationship: String,
  isPrimary: Boolean
}
```

## SOSAlerts

```js
{
  userId: ObjectId,
  type: 'manual' | 'auto_detection' | 'voice' | 'offline',
  status: 'active' | 'resolved' | 'cancelled',
  latitude: Number,
  longitude: Number,
  address: String,
  severity: String,
  shareToken: String,
  notifiedContacts: [{ name, phone, notifiedAt }],
  responseTimeMs: Number,
  resolvedAt: Date
}
```

## AccidentReports

```js
{
  userId: ObjectId,
  detectionSource: String,
  speedBefore, speedAfter, impactForce: Number,
  cancelled, autoTriggered: Boolean,
  latitude, longitude: Number
}
```

## Locations

```js
{
  userId: ObjectId,
  sosAlertId: ObjectId,
  latitude, longitude, accuracy, speed, heading: Number
}
```

## AIAnalysis

```js
{
  userId: ObjectId,
  imageUrl: String,
  severity: 'minor' | 'moderate' | 'severe' | 'critical',
  confidence: Number,
  recommendation: String,
  factors: [{ label, score }],
  simulated: Boolean
}
```

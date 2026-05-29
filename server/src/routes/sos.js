import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import SOSAlert from '../models/SOSAlert.js';
import EmergencyContact from '../models/EmergencyContact.js';
import Location from '../models/Location.js';
import AccidentReport from '../models/AccidentReport.js';
import { auth, optionalAuth } from '../middleware/auth.js';
import { getNearbyServices } from '../utils/mockServices.js';
import { simulateAccidentDetection } from '../utils/aiSeverity.js';

const router = express.Router();

router.post('/trigger', auth, async (req, res) => {
  const { latitude, longitude, address, type = 'manual', severity = 'unknown' } = req.body;
  if (latitude == null || longitude == null) {
    return res.status(400).json({ message: 'Location required' });
  }

  const contacts = await EmergencyContact.find({ userId: req.user._id });
  const shareToken = uuidv4().slice(0, 12);

  const alert = await SOSAlert.create({
    userId: req.user._id,
    type,
    latitude,
    longitude,
    address: address || `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`,
    severity,
    shareToken,
    notifiedContacts: contacts.map((c) => ({
      name: c.name,
      phone: c.phone,
      notifiedAt: new Date(),
    })),
  });

  await Location.create({
    userId: req.user._id,
    sosAlertId: alert._id,
    latitude,
    longitude,
  });

  const nearby = getNearbyServices(latitude, longitude);

  res.status(201).json({
    alert,
    shareUrl: `/track/${shareToken}`,
    nearbyServices: nearby.slice(0, 8),
    message: 'Emergency SOS activated. Contacts notified.',
  });
});

router.post('/detect', auth, async (req, res) => {
  const detection = simulateAccidentDetection(req.body);
  if (detection.detected) {
    await AccidentReport.create({
      userId: req.user._id,
      detectionSource: req.body.source || 'simulation',
      ...req.body,
      autoTriggered: true,
    });
  }
  res.json(detection);
});

router.post('/cancel/:id', auth, async (req, res) => {
  const alert = await SOSAlert.findOne({ _id: req.params.id, userId: req.user._id });
  if (!alert) return res.status(404).json({ message: 'Alert not found' });
  alert.status = 'cancelled';
  await alert.save();
  res.json({ alert });
});

router.post('/resolve/:id', auth, async (req, res) => {
  const alert = await SOSAlert.findOne({ _id: req.params.id, userId: req.user._id });
  if (!alert) return res.status(404).json({ message: 'Alert not found' });
  alert.status = 'resolved';
  alert.resolvedAt = new Date();
  if (alert.createdAt) {
    alert.responseTimeMs = Date.now() - new Date(alert.createdAt).getTime();
  }
  await alert.save();
  res.json({ alert });
});

router.get('/active', auth, async (req, res) => {
  const alerts = await SOSAlert.find({ userId: req.user._id, status: 'active' }).sort({ createdAt: -1 });
  res.json({ alerts });
});

router.get('/history', auth, async (req, res) => {
  const alerts = await SOSAlert.find({ userId: req.user._id }).sort({ createdAt: -1 }).limit(50);
  res.json({ alerts });
});

router.get('/track/:token', optionalAuth, async (req, res) => {
  const alert = await SOSAlert.findOne({ shareToken: req.params.token, status: 'active' });
  if (!alert) return res.status(404).json({ message: 'Tracking link invalid or expired' });
  const locations = await Location.find({ sosAlertId: alert._id }).sort({ createdAt: -1 }).limit(100);
  const nearby = getNearbyServices(alert.latitude, alert.longitude);
  res.json({ alert, locations: locations.reverse(), nearbyServices: nearby });
});

router.post('/location', auth, async (req, res) => {
  const { sosAlertId, latitude, longitude, accuracy, speed, heading } = req.body;
  const loc = await Location.create({
    userId: req.user._id,
    sosAlertId,
    latitude,
    longitude,
    accuracy,
    speed,
    heading,
  });
  if (sosAlertId) {
    await SOSAlert.findByIdAndUpdate(sosAlertId, { latitude, longitude });
  }
  res.json({ location: loc });
});

router.post('/offline', auth, async (req, res) => {
  const { latitude, longitude, address, contacts, smsPayload } = req.body;
  const alert = await SOSAlert.create({
    userId: req.user._id,
    type: 'offline',
    latitude: latitude || 0,
    longitude: longitude || 0,
    address: address || 'Last known location (offline)',
    shareToken: uuidv4().slice(0, 12),
    notifiedContacts: (contacts || []).map((c) => ({ name: c.name, phone: c.phone, notifiedAt: new Date() })),
  });
  res.status(201).json({
    alert,
    offline: true,
    smsSimulated: true,
    smsPayload: smsPayload || `ROADSOS EMERGENCY: ${req.user.name} needs help at ${latitude},${longitude}. Call 108.`,
    message: 'Offline emergency mode — data saved locally and SMS queued',
  });
});

export default router;

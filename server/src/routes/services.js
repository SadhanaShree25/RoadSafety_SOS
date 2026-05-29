import express from 'express';
import { getNearbyServices } from '../utils/mockServices.js';

const router = express.Router();

router.get('/nearby', (req, res) => {
  const lat = parseFloat(req.query.lat) || 12.9915;
  const lng = parseFloat(req.query.lng) || 80.2337;
  const radius = parseFloat(req.query.radius) || 15;
  const type = req.query.type;

  let services = getNearbyServices(lat, lng, radius);
  if (type) {
    services = services.filter((s) => s.type === type || (type === 'hospital' && s.type === 'trauma'));
  }

  res.json({ services, location: { lat, lng } });
});

export default router;

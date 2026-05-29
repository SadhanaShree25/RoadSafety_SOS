import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDb, printMongoHelp } from './connectDb.js';
import User from '../models/User.js';
import EmergencyContact from '../models/EmergencyContact.js';
import SOSAlert from '../models/SOSAlert.js';
import AccidentReport from '../models/AccidentReport.js';
import AIAnalysis from '../models/AIAnalysis.js';
import { v4 as uuidv4 } from 'uuid';

dotenv.config();

async function seed() {
  try {
    await connectDb();
  } catch (err) {
    printMongoHelp(err);
    throw err;
  }

  await Promise.all([
    User.deleteMany({}),
    EmergencyContact.deleteMany({}),
    SOSAlert.deleteMany({}),
    AccidentReport.deleteMany({}),
    AIAnalysis.deleteMany({}),
  ]);

  const demoUser = new User({
    name: 'Demo Rider',
    email: 'demo@roadsos.ai',
    password: 'demo123',
    phone: '+91 98765 43210',
    bloodGroup: 'O+',
    language: 'en',
  });
  await demoUser.save();

  const contacts = await EmergencyContact.insertMany([
    { userId: demoUser._id, name: 'Priya Kumar', phone: '+91 91234 56789', relationship: 'Spouse', isPrimary: true },
    { userId: demoUser._id, name: 'Rajesh Kumar', phone: '+91 99887 76655', relationship: 'Father' },
    { userId: demoUser._id, name: 'Emergency Helpline', phone: '108', relationship: 'Ambulance' },
  ]);

  demoUser.emergencyContacts = contacts.map((c) => c._id);
  await demoUser.save();

  const alerts = [];
  for (let i = 0; i < 12; i++) {
    const daysAgo = Math.floor(Math.random() * 30);
    const created = new Date(Date.now() - daysAgo * 86400000);
    alerts.push({
      userId: demoUser._id,
      type: ['manual', 'auto_detection', 'voice', 'offline'][i % 4],
      status: i < 2 ? 'active' : 'resolved',
      latitude: 12.9915 + (Math.random() - 0.5) * 0.05,
      longitude: 80.2337 + (Math.random() - 0.5) * 0.05,
      address: `Chennai Zone ${i + 1}`,
      severity: ['minor', 'moderate', 'severe', 'critical'][i % 4],
      shareToken: uuidv4().slice(0, 12),
      responseTimeMs: 120000 + Math.random() * 300000,
      createdAt: created,
      updatedAt: created,
    });
  }
  await SOSAlert.insertMany(alerts);

  await AIAnalysis.insertMany([
    { userId: demoUser._id, severity: 'critical', confidence: 94, recommendation: 'Immediate ambulance required.', simulated: true },
    { userId: demoUser._id, severity: 'moderate', confidence: 82, recommendation: 'Call ambulance within 15 minutes.', simulated: true },
  ]);

  console.log('Seed complete!');
  console.log('Demo login: demo@roadsos.ai / demo123');
  process.exit(0);
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});

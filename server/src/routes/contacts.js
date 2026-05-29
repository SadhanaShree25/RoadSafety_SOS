import express from 'express';
import EmergencyContact from '../models/EmergencyContact.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', auth, async (req, res) => {
  const contacts = await EmergencyContact.find({ userId: req.user._id }).sort({ isPrimary: -1, createdAt: -1 });
  res.json({ contacts });
});

router.post('/', auth, async (req, res) => {
  const { name, phone, relationship, isPrimary } = req.body;
  if (!name || !phone || !relationship) {
    return res.status(400).json({ message: 'Name, phone and relationship required' });
  }
  if (isPrimary) {
    await EmergencyContact.updateMany({ userId: req.user._id }, { isPrimary: false });
  }
  const contact = await EmergencyContact.create({
    userId: req.user._id,
    name,
    phone,
    relationship,
    isPrimary: !!isPrimary,
  });
  res.status(201).json({ contact });
});

router.put('/:id', auth, async (req, res) => {
  const contact = await EmergencyContact.findOne({ _id: req.params.id, userId: req.user._id });
  if (!contact) return res.status(404).json({ message: 'Contact not found' });
  const { name, phone, relationship, isPrimary } = req.body;
  if (name) contact.name = name;
  if (phone) contact.phone = phone;
  if (relationship) contact.relationship = relationship;
  if (isPrimary !== undefined) {
    if (isPrimary) await EmergencyContact.updateMany({ userId: req.user._id }, { isPrimary: false });
    contact.isPrimary = isPrimary;
  }
  await contact.save();
  res.json({ contact });
});

router.delete('/:id', auth, async (req, res) => {
  const result = await EmergencyContact.deleteOne({ _id: req.params.id, userId: req.user._id });
  if (!result.deletedCount) return res.status(404).json({ message: 'Contact not found' });
  res.json({ message: 'Contact deleted' });
});

export default router;

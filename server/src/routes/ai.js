import express from 'express';
import multer from 'multer';
import AIAnalysis from '../models/AIAnalysis.js';
import { auth } from '../middleware/auth.js';
import { analyzeAccidentImage } from '../utils/aiSeverity.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

router.post('/severity', auth, upload.single('image'), async (req, res) => {
  const buffer = req.file?.buffer;
  const filename = req.file?.originalname || 'upload.jpg';
  const result = analyzeAccidentImage(buffer, filename);

  const analysis = await AIAnalysis.create({
    userId: req.user._id,
    imageUrl: req.file ? `upload://${filename}` : '',
    ...result,
  });

  res.json({ analysis: { ...result, id: analysis._id, createdAt: analysis.createdAt } });
});

router.post('/severity/demo', auth, async (req, res) => {
  const { severity } = req.body;
  const levels = ['minor', 'moderate', 'severe', 'critical'];
  const s = levels.includes(severity) ? severity : levels[Math.floor(Math.random() * levels.length)];
  const result = analyzeAccidentImage(Buffer.alloc(50000 + levels.indexOf(s) * 20000), `demo-${s}.jpg`);
  result.severity = s;

  const analysis = await AIAnalysis.create({ userId: req.user._id, ...result });
  res.json({ analysis: { ...result, id: analysis._id } });
});

router.get('/history', auth, async (req, res) => {
  const analyses = await AIAnalysis.find({ userId: req.user._id }).sort({ createdAt: -1 }).limit(20);
  res.json({ analyses });
});

export default router;

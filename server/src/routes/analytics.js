import express from 'express';
import SOSAlert from '../models/SOSAlert.js';
import AccidentReport from '../models/AccidentReport.js';
import AIAnalysis from '../models/AIAnalysis.js';
import { auth } from '../middleware/auth.js';
import { getHeatmapData } from '../utils/mockServices.js';

const router = express.Router();

router.get('/dashboard', auth, async (req, res) => {
  const userId = req.user._id;
  const [totalSOS, activeSOS, reports, analyses, recentAlerts] = await Promise.all([
    SOSAlert.countDocuments({ userId }),
    SOSAlert.countDocuments({ userId, status: 'active' }),
    AccidentReport.countDocuments({ userId }),
    AIAnalysis.countDocuments({ userId }),
    SOSAlert.find({ userId }).sort({ createdAt: -1 }).limit(10),
  ]);

  const resolved = await SOSAlert.find({ userId, status: 'resolved', responseTimeMs: { $exists: true } });
  const avgResponseMs =
    resolved.length > 0
      ? resolved.reduce((s, a) => s + (a.responseTimeMs || 0), 0) / resolved.length
      : 245000;

  const byType = await SOSAlert.aggregate([
    { $match: { userId } },
    { $group: { _id: '$type', count: { $sum: 1 } } },
  ]);

  const bySeverity = await SOSAlert.aggregate([
    { $match: { userId } },
    { $group: { _id: '$severity', count: { $sum: 1 } } },
  ]);

  const monthly = await SOSAlert.aggregate([
    { $match: { userId } },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  res.json({
    stats: {
      totalIncidents: totalSOS + reports,
      sosActivations: totalSOS,
      activeEmergencies: activeSOS,
      aiAnalyses: analyses,
      avgResponseMinutes: Math.round(avgResponseMs / 60000),
      livesPotentiallySaved: Math.floor(totalSOS * 0.85),
    },
    charts: {
      byType: byType.map((x) => ({ label: x._id, value: x.count })),
      bySeverity: bySeverity.map((x) => ({ label: x._id || 'unknown', value: x.count })),
      monthly: monthly.map((x) => ({ month: x._id, incidents: x.count })),
    },
    heatmap: getHeatmapData(),
    recentAlerts,
    dangerousZones: getHeatmapData()
      .sort((a, b) => b.intensity - a.intensity)
      .slice(0, 5)
      .map((z) => ({ zone: z.zone, risk: Math.round(z.intensity * 100) })),
  });
});

export default router;

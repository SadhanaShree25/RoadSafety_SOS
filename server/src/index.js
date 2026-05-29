import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import authRoutes from './routes/auth.js';
import contactRoutes from './routes/contacts.js';
import sosRoutes from './routes/sos.js';
import aiRoutes from './routes/ai.js';
import analyticsRoutes from './routes/analytics.js';
import servicesRoutes from './routes/services.js';
import assistantRoutes from './routes/assistant.js';
import { connectDb, printMongoHelp } from './utils/connectDb.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '10mb' }));

app.get('/api/health', (_, res) => {
  res.json({ status: 'ok', service: 'RoadSoS AI API', version: '1.0.0' });
});

app.use('/api/auth', authRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/sos', sosRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/services', servicesRoutes);
app.use('/api/assistant', assistantRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: err.message || 'Server error' });
});

async function start() {
  try {
    await connectDb();
  } catch (err) {
    console.warn('MongoDB unavailable — API will run with limited persistence:', err.message);
    printMongoHelp(err);
  }

  const server = app.listen(PORT, () => {
    console.log(`RoadSoS AI server running on http://localhost:${PORT}`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} is already in use. Stop the other process or set PORT=5001 in .env`);
      process.exit(1);
    }
    throw err;
  });
}

start();

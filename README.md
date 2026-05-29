# RoadSoS AI

**Saving Lives with AI** — An AI-powered emergency road accident response platform built for hackathon demo and IIT Madras jury evaluation.

## Problem Statement

India records millions of road accidents annually. Delays in detection, inaccurate location sharing, and slow routing to trauma centres cost lives during the golden hour.

## Solution

RoadSoS AI combines accident detection, one-tap SOS, live GPS tracking, nearby emergency services, AI severity analysis, voice commands (English + Tamil), offline emergency mode, and an analytics dashboard — in one professional, demo-ready platform.

## Features

| Feature | Description |
|---------|-------------|
| AI Accident Detection | Speed drop, accelerometer, gyro simulation + 10s auto-SOS countdown |
| Emergency SOS | GPS capture, contact alerts, shareable tracking link |
| Live Location | Real-time map marker, route polyline, family tracking page |
| Nearby Services | Hospitals, trauma centres, 108, police, rescue (Chennai demo data) |
| AI Severity Analyzer | Image upload → severity + confidence + recommendations |
| Voice SOS | "Help", "Emergency", Tamil commands |
| Offline Mode | Local storage + simulated SMS queue |
| Emergency Contacts | CRUD for family contacts |
| Analytics Dashboard | Incidents, heatmap, charts, dangerous zones |
| AI Assistant | Rule-based first aid chatbot (EN + TA) |

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS v4, Framer Motion, Leaflet, Recharts
- **Backend:** Node.js, Express.js, JWT auth
- **Database:** MongoDB (Mongoose)
- **AI:** Simulated severity + detection (Python `predict.py` for TensorFlow path)
- **Maps:** OpenStreetMap (default) or **Google Maps** (optional API key)

## Screenshots

Placeholder previews are in `docs/screenshots/`. Replace with your own PNGs (see `docs/screenshots/README.md`).

| Preview | Description |
|---------|-------------|
| ![Landing](docs/screenshots/01-landing.svg) | Landing hero |
| ![Dashboard](docs/screenshots/02-dashboard.svg) | Dashboard + demo |
| ![Accident modal](docs/screenshots/03-accident-modal.svg) | Auto-SOS countdown |
| ![AI Severity](docs/screenshots/06-ai-severity.svg) | Critical prediction |
| ![Mobile](docs/screenshots/08-mobile.svg) | Mobile layout |

## Google Maps (optional)

Add to `client/.env`:

```env
VITE_GOOGLE_MAPS_API_KEY=your-key-here
```

Full setup: [docs/GOOGLE_MAPS_SETUP.md](docs/GOOGLE_MAPS_SETUP.md)

## What can you use this for?

See **[docs/WHAT_YOU_CAN_USE_THIS_FOR.md](docs/WHAT_YOU_CAN_USE_THIS_FOR.md)** — hackathon, portfolio, pitch, extensions (108 API, real AI, SMS), and presentation checklist.

## Quick Start

### Prerequisites

- Node.js 18+
- MongoDB (optional — server runs without DB but auth/data need it)

### 1. Backend

```bash
cd server
npm install
cp .env.example .env
# Start MongoDB, then:
npm run seed
npm run dev
```

### 2. Frontend

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

Open **http://localhost:5173**

### Demo Login

- Email: `demo@roadsos.ai`
- Password: `demo123`

## Demo Walkthrough (60 seconds)

1. **Landing** — Show hero, features, workflow
2. **Login** — Use demo credentials
3. **Dashboard** — Click **Simulate Accident Detection** → countdown → cancel or let SOS fire
4. **SOS** — Red button → emergency card with lat/lng
5. **Emergency Map** — Nearby hospitals & 108
6. **AI Severity** — Upload image or demo "Critical"
7. **Assistant** — Ask "unconscious victim"
8. **Analytics** — Heatmap + charts
9. **Offline** — Disable network → trigger SOS → offline banner

## Project Structure

```
Roadsafety/
├── client/          # React frontend
├── server/          # Express API
├── server/ai-service/  # Python AI stub
└── docs/            # API, architecture, deployment, PPT
```

## API Documentation

See [docs/API.md](docs/API.md)

## Architecture

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)

## Deployment

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)

## Next steps (completed in repo)

- [x] Screenshot placeholders in `docs/screenshots/`
- [x] Mobile layout (drawer nav, safe areas, responsive maps)
- [x] Optional Google Maps via `VITE_GOOGLE_MAPS_API_KEY`
- [x] Usage guide for hackathon, portfolio, and product pitch

## Future Scope

- Integration with 108/112 government APIs
- Real TensorFlow model on edge devices
- Wearable accelerometer BLE sync
- State-wide trauma centre registry
- NHAI highway camera fusion

## License

MIT — Hackathon project

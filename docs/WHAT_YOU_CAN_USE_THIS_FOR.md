# What You Can Use RoadSoS AI For

## 1. Hackathon & College Submission (IIT Madras / Smart India)

- **Live demo** in 60–120 seconds using the Dashboard demo panel
- **7-slide PPT** content in `docs/PPT_CONTENT.md`
- **Judge script** in `docs/JUDGE_SCRIPT.md`
- Shows AI + social impact + full-stack skills

## 2. Portfolio & Resume

- Full-stack project: React, Node, MongoDB Atlas, JWT, maps, charts
- Deploy frontend (Vercel) + backend (Render) and link on resume/LinkedIn
- Replace screenshot placeholders in README with real captures

## 3. Road Safety / Health-Tech Pitch

- Pitch as **MVP** for:
  - Delivery platforms (Swiggy, Zomato riders)
  - Bike insurance apps
  - State road safety departments
- Emphasize: golden hour, 108 integration path, Tamil voice SOS

## 4. Learning & Practice

| Topic | Where in project |
|--------|------------------|
| REST APIs | `server/src/routes/` |
| JWT auth | `server/src/middleware/auth.js` |
| React Context | `client/src/context/` |
| Maps | `MapView`, Leaflet or Google |
| Charts | `Analytics.jsx` + Recharts |
| File upload | `ai.js` + multer |
| PWA | `manifest.json`, `sw.js` |

## 5. Extension Ideas (Real Product)

1. **108 / 112 API** — send SOS payload to government emergency API
2. **Real TensorFlow model** — `server/ai-service/predict.py` + camera on phone
3. **Wearable / phone sensors** — Bluetooth accelerometer for real crash detection
4. **SMS gateway** — Twilio/MSG91 for offline mode (replace simulation)
5. **NHAI / traffic data** — feed heatmap from official accident data
6. **Hospital bed API** — live trauma centre capacity

## 6. Who Benefits (User Stories)

| User | How they use it |
|------|------------------|
| Bike/car driver | SOS, accident detection, voice help |
| Delivery agent | One-tap SOS while on road |
| Family | `/track/:token` live location link |
| Police / ambulance | Nearby routing + severity triage |
| Government | Analytics heatmap for dangerous zones |

## 7. Deployment Uses

- **Demo URL** for judges and mentors
- **MongoDB Atlas** — cloud database, no local install
- **Google Maps key** — optional premium map experience
- **PWA** — “Add to Home Screen” on Android for app-like SOS

## 8. What It Is NOT (Be Honest in Presentations)

- Not connected to real 108 yet (simulated alerts)
- AI severity is **demo simulation** (architecture ready for real model)
- Nearby hospitals use **mock Chennai data** (replace with Places API / govt registry)

Say: *“This is a production-style MVP; APIs are designed for government and hospital integration.”*

## 9. Quick Checklist Before Presenting

- [ ] `npm run seed` — demo user works
- [ ] MongoDB Atlas IP whitelist
- [ ] Screenshot folder updated in README
- [ ] Google Maps key (optional)
- [ ] Practice: simulate accident → SOS → map → AI critical
- [ ] Phone hotspot backup if WiFi fails (offline mode demo)

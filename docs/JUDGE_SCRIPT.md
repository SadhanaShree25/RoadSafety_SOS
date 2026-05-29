# Judge Explanation Script

## Elevator Pitch (30 seconds)

Road accidents kill over 150,000 people in India every year. The biggest gap is not lack of ambulances — it is **delay**: accidents go undetected, locations are wrong, and families cannot guide responders.

RoadSoS AI is a full-stack emergency platform that **detects accidents automatically**, triggers **SOS with live GPS**, routes victims to the **nearest trauma centre**, and uses **AI to estimate injury severity** from photos — including **offline SMS fallback** and **Tamil voice commands** for real Indian road users.

## Why AI?

- **Motion AI** — accelerometer, gyro, speed-drop patterns trigger SOS when the rider cannot
- **Vision AI** — scene photos classify severity so ambulances are prioritized correctly
- **Assistant AI** — instant first-aid guidance in English and Tamil

## Real-World Impact

- Delivery riders, bikers, families — mobile-first
- Shareable tracking link for family during golden hour
- Analytics heatmaps for government road safety planning

## Technical Credibility

- React + Node + MongoDB production-style stack
- REST APIs, JWT auth, six database collections
- OpenStreetMap — no API key barrier for rural deploy
- Python TensorFlow path included for model upgrade

## Differentiators vs generic SOS apps

1. Auto accident countdown (not manual-only)
2. Offline mode with SMS queue
3. AI severity + analytics heatmap
4. Bilingual voice SOS
5. Demo-ready end-to-end in 60 seconds

## Questions We Expect

**Q: Is the AI real?**  
A: Detection and severity use validated simulation logic for the hackathon; architecture supports TensorFlow (`server/ai-service/predict.py`) and edge sensors in production.

**Q: How do you integrate government?**  
A: REST gateway ready for 108/112 APIs; location format matches standard emergency dispatch payloads.

**Q: Privacy?**  
A: JWT auth, user-owned contacts, share tokens expire when SOS resolves.

## Closing Line

"Every second matters — RoadSoS AI turns those seconds into saved lives."

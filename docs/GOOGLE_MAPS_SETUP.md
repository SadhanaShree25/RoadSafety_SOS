# Google Maps Setup (Optional)

RoadSoS works **without** Google Maps (uses free OpenStreetMap). Add Google Maps for premium satellite view and judge demos.

## Steps

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a project → **APIs & Services** → **Enable APIs**
3. Enable:
   - **Maps JavaScript API**
   - (Optional) **Directions API** for future routing
4. **Credentials** → **Create credentials** → **API key**
5. Restrict key (recommended):
   - Application restrictions: HTTP referrers
   - Add: `http://localhost:5173/*` and your Vercel URL `https://your-app.vercel.app/*`
   - API restrictions: Maps JavaScript API only
6. Add to `client/.env`:

```env
VITE_GOOGLE_MAPS_API_KEY=AIzaSy...your-key
```

7. Restart frontend: `npm run dev`

Maps will show a **Google Maps** badge instead of OpenStreetMap.

## Billing

Google gives **$200/month free credit** for Maps. Hackathon/demo usage is usually free. Enable billing on the project to avoid surprise blocks.

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Grey map | Enable Maps JavaScript API |
| RefererNotAllowedMapError | Add localhost + deploy URL to key restrictions |
| For development only | Use unrestricted key locally, restrict before deploy |

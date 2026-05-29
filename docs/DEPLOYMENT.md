# Deployment Guide

## Frontend — Vercel

1. Push repo to GitHub
2. Import project in Vercel, set root to `client`
3. Environment variable: `VITE_API_URL=https://your-api.onrender.com/api`
4. Build: `npm run build` · Output: `dist`

## Backend — Render / Railway

1. New Web Service, root `server`
2. Build: `npm install`
3. Start: `npm start`
4. Environment:
   - `MONGODB_URI` — MongoDB Atlas connection string
   - `JWT_SECRET` — strong random secret
   - `CLIENT_URL` — Vercel URL
5. Run seed once: `npm run seed`

## MongoDB Atlas

1. Create free cluster
2. Allow access from anywhere (hackathon) or Render IPs
3. Copy connection string to `MONGODB_URI`

## Post-Deploy Checklist

- [ ] CORS `CLIENT_URL` matches frontend
- [ ] Seed demo user
- [ ] HTTPS enabled
- [ ] PWA manifest loads from Vercel

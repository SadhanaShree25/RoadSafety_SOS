# RoadSoS AI — API Documentation

Base URL: `http://localhost:5000/api`

## Auth

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/auth/register` | `{ name, email, password, phone? }` | Register |
| POST | `/auth/login` | `{ email, password }` | Login → `{ token, user }` |
| GET | `/auth/me` | Bearer token | Current user |
| PATCH | `/auth/me` | Profile fields | Update profile |

## Emergency Contacts

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/contacts` | List contacts |
| POST | `/contacts` | `{ name, phone, relationship, isPrimary? }` |
| PUT | `/contacts/:id` | Update |
| DELETE | `/contacts/:id` | Delete |

## SOS & Location

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/sos/trigger` | `{ latitude, longitude, address?, type?, severity? }` |
| POST | `/sos/detect` | Accelerometer/speed metrics → detection result |
| POST | `/sos/cancel/:id` | Cancel alert |
| POST | `/sos/resolve/:id` | Resolve alert |
| GET | `/sos/active` | Active alerts |
| GET | `/sos/history` | History |
| GET | `/sos/track/:token` | Public family tracking |
| POST | `/sos/location` | Update live position |
| POST | `/sos/offline` | Offline emergency payload |

## AI

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/ai/severity` | multipart `image` |
| POST | `/ai/severity/demo` | `{ severity? }` |
| GET | `/ai/history` | Past analyses |

## Services & Analytics

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/services/nearby?lat=&lng=&type=` | Nearby emergency services |
| GET | `/analytics/dashboard` | Stats + charts + heatmap |
| POST | `/assistant/chat` | `{ message, language?, lat?, lng? }` |

## Health

`GET /api/health` → `{ status: "ok" }`

/** Mock nearby emergency services for demo (IIT Madras area coordinates) */

const BASE_LAT = 12.9915;
const BASE_LNG = 80.2337;

function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

const SERVICES = [
  { id: 'h1', type: 'hospital', name: 'Apollo Hospitals Greams Road', phone: '+91 44 2829 3333', lat: 13.0604, lng: 80.2496, beds: 450 },
  { id: 'h2', type: 'trauma', name: 'Rajiv Gandhi Govt Hospital Trauma Centre', phone: '+91 44 2530 5000', lat: 13.0827, lng: 80.2707, beds: 200 },
  { id: 'h3', type: 'hospital', name: 'MIOT International', phone: '+91 44 4200 2288', lat: 13.0212, lng: 80.1834, beds: 350 },
  { id: 'a1', type: 'ambulance', name: '108 Emergency Ambulance', phone: '108', lat: 12.985, lng: 80.24, available: true },
  { id: 'a2', type: 'ambulance', name: 'Red Cross Ambulance Unit', phone: '+91 44 2815 1818', lat: 13.01, lng: 80.22, available: true },
  { id: 'p1', type: 'police', name: 'Adyar Police Station', phone: '100', lat: 13.0067, lng: 80.2575 },
  { id: 'p2', type: 'police', name: 'Guindy Traffic Police', phone: '100', lat: 13.0108, lng: 80.212 },
  { id: 'r1', type: 'rescue', name: 'TN Highway Rescue Team', phone: '+91 98400 10800', lat: 12.97, lng: 80.25 },
];

export function getNearbyServices(lat = BASE_LAT, lng = BASE_LNG, radiusKm = 15) {
  return SERVICES.map((s) => {
    const distance = haversine(lat, lng, s.lat, s.lng);
    const etaMinutes = Math.max(3, Math.round(distance * 3 + Math.random() * 5));
    return {
      ...s,
      distance: Math.round(distance * 10) / 10,
      distanceUnit: 'km',
      etaMinutes,
      etaLabel: `${etaMinutes} min`,
      directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}`,
    };
  })
    .filter((s) => s.distance <= radiusKm)
    .sort((a, b) => a.distance - b.distance);
}

export function getHeatmapData() {
  return [
    { lat: 13.0827, lng: 80.2707, intensity: 0.9, zone: 'Anna Salai Junction' },
    { lat: 12.9716, lng: 80.2206, intensity: 0.85, zone: 'OMR IT Corridor' },
    { lat: 13.0108, lng: 80.212, intensity: 0.75, zone: 'Guindy Flyover' },
    { lat: 12.9349, lng: 80.142, intensity: 0.7, zone: 'Tambaram Highway' },
    { lat: 13.0604, lng: 80.2496, intensity: 0.65, zone: 'Mount Road' },
    { lat: 12.9915, lng: 80.2337, intensity: 0.55, zone: 'IIT Madras Area' },
  ];
}

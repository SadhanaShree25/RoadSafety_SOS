/** Mock data — Mumbai, Pune, Chennai emergency services */

export const LIVE_STATS = [
  { value: '1,68,000+', label: 'Lives Impacted' },
  { value: '65%', label: 'Response Time Reduced' },
  { value: '24/7', label: 'AI Monitoring' },
  { value: '12s', label: 'Avg SOS Dispatch' },
];

export const FEATURES_GRID = [
  { icon: 'Zap', title: 'AI Crash Detection', desc: 'Speed drop, impact & motion sensors trigger auto-SOS' },
  { icon: 'MapPin', title: 'Live GPS Tracking', desc: 'Family tracks victim in real time on map' },
  { icon: 'Brain', title: 'AI Severity Scan', desc: 'Photo analysis: Minor → Critical triage' },
  { icon: 'Mic', title: 'Voice SOS', desc: 'Say Help or Emergency — hands-free alert' },
  { icon: 'Hospital', title: 'Nearest Hospitals', desc: 'Lilavati, AIIMS, Apollo with ETA' },
  { icon: 'WifiOff', title: 'Offline Mode', desc: 'SMS queue when network fails' },
];

export const INDIAN_SERVICES = [
  { id: 'm1', type: 'hospital', name: 'Lilavati Hospital', phone: '+91 22 2675 1000', lat: 19.0612, lng: 72.8296, city: 'Mumbai' },
  { id: 'm2', type: 'trauma', name: 'AIIMS Mumbai Trauma', phone: '+91 22 2410 7000', lat: 19.1197, lng: 72.8468, city: 'Mumbai' },
  { id: 'm3', type: 'ambulance', name: '108 Maharashtra', phone: '108', lat: 19.076, lng: 72.8777, city: 'Mumbai' },
  { id: 'p1', type: 'hospital', name: 'Ruby Hall Clinic', phone: '+91 20 2612 3333', lat: 18.5074, lng: 73.8077, city: 'Pune' },
  { id: 'p2', type: 'police', name: 'Pune City Police', phone: '100', lat: 18.5204, lng: 73.8567, city: 'Pune' },
  { id: 'c1', type: 'hospital', name: 'Apollo Hospitals Greams Rd', phone: '+91 44 2829 3333', lat: 13.0604, lng: 80.2496, city: 'Chennai' },
  { id: 'c2', type: 'trauma', name: 'Rajiv Gandhi Govt Hospital', phone: '+91 44 2530 5000', lat: 13.0827, lng: 80.2707, city: 'Chennai' },
  { id: 'c3', type: 'ambulance', name: '108 Tamil Nadu', phone: '108', lat: 12.9915, lng: 80.2337, city: 'Chennai' },
  { id: 'c4', type: 'police', name: 'Adyar Police Station', phone: '100', lat: 13.0067, lng: 80.2575, city: 'Chennai' },
];

export function enrichServices(services, userLat, userLng) {
  const R = 6371;
  const dist = (lat1, lon1, lat2, lon2) => {
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  };
  return services.map((s) => {
    const distance = dist(userLat, userLng, s.lat, s.lng);
    const etaMinutes = Math.max(4, Math.round(distance * 2.8 + 3));
    return {
      ...s,
      distance: Math.round(distance * 10) / 10,
      etaLabel: `${etaMinutes} min`,
      etaMinutes,
      directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}`,
    };
  }).sort((a, b) => a.distance - b.distance);
}

export const MOCK_INCIDENT = {
  message: 'Live: SOS triggered near Western Express Highway, Mumbai',
  time: '2 min ago',
  severity: 'Critical',
};

export const ASSISTANT_RESPONSES = {
  bleeding: 'Apply firm pressure with a clean cloth for 10+ minutes. Do not remove embedded objects. Call 108 immediately if blood soaks through.',
  accident: 'Ensure scene safety. Check breathing. Call 108. Do not move victim unless in immediate danger. Share location via RoadSoS SOS.',
  hospital: 'Open Emergency Map for Lilavati, AIIMS, Apollo near you with distance and ETA. Tap SOS to share live GPS.',
  unconscious: 'Check responsiveness and breathing. Call 108. Start CPR if not breathing. Do not move neck if spinal injury suspected.',
  burn: 'Cool burn under running water 20 minutes. Remove tight jewelry. Cover with sterile dressing. No ice or butter.',
  helmet: 'Do not remove helmet if conscious. Stabilize head. Wait for trained responders.',
  default: 'I am RoadSoS AI. Ask about bleeding, accidents, burns, unconscious victims, or nearest hospitals.',
};

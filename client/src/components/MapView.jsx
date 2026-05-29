import EmergencyMap from './EmergencyMap';
import GoogleEmergencyMap from './GoogleEmergencyMap';

const GOOGLE_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

/**
 * Uses Google Maps when VITE_GOOGLE_MAPS_API_KEY is set; otherwise OpenStreetMap (Leaflet).
 */
export default function MapView(props) {
  if (GOOGLE_KEY?.trim()) {
    return <GoogleEmergencyMap apiKey={GOOGLE_KEY.trim()} {...props} />;
  }
  return <EmergencyMap {...props} />;
}

export function MapProviderBadge() {
  const provider = GOOGLE_KEY?.trim() ? 'Google Maps' : 'OpenStreetMap';
  return (
    <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
      {provider}
    </span>
  );
}

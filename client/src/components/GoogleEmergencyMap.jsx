import { useMemo } from 'react';
import { GoogleMap, useJsApiLoader, Marker, Circle, Polyline, InfoWindow } from '@react-google-maps/api';
import { useState } from 'react';

const mapStyles = [
  { elementType: 'geometry', stylers: [{ color: '#0f172a' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#94a3b8' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#1e293b' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#0c4a6e' }] },
];

const serviceColors = {
  hospital: '#22d3ee',
  trauma: '#a855f7',
  ambulance: '#ef4444',
  police: '#3b82f6',
  rescue: '#f59e0b',
};

export default function GoogleEmergencyMap({
  apiKey,
  center = [12.9915, 80.2337],
  userPosition,
  services = [],
  heatmap = [],
  route = [],
  height = '400px',
  zoom = 13,
}) {
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: apiKey,
    id: 'roadsos-google-map',
  });

  const [activeInfo, setActiveInfo] = useState(null);

  const mapCenter = useMemo(() => {
    if (userPosition?.lat) return { lat: userPosition.lat, lng: userPosition.lng };
    return { lat: center[0], lng: center[1] };
  }, [userPosition, center]);

  if (loadError) {
    return (
      <div style={{ height }} className="rounded-2xl bg-slate-900 flex items-center justify-center text-red-400 p-4 text-center text-sm">
        Google Maps failed to load. Check VITE_GOOGLE_MAPS_API_KEY and billing in Google Cloud Console.
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div style={{ height }} className="rounded-2xl bg-slate-900 flex items-center justify-center text-slate-400">
        Loading Google Maps...
      </div>
    );
  }

  return (
    <div style={{ height }} className="rounded-2xl overflow-hidden border border-slate-700">
      <GoogleMap
        mapContainerStyle={{ width: '100%', height: '100%' }}
        center={mapCenter}
        zoom={zoom}
        options={{ styles: mapStyles, disableDefaultUI: false, zoomControl: true }}
      >
        {userPosition?.lat && (
          <Marker position={{ lat: userPosition.lat, lng: userPosition.lng }} title="Your location" label="You" />
        )}
        {services.map((s) => (
          <Marker
            key={s.id}
            position={{ lat: s.lat, lng: s.lng }}
            title={s.name}
            onClick={() => setActiveInfo(s)}
          />
        ))}
        {heatmap.map((h, i) => (
          <Circle
            key={i}
            center={{ lat: h.lat, lng: h.lng }}
            radius={800 * h.intensity}
            options={{
              fillColor: '#ef4444',
              fillOpacity: 0.15,
              strokeColor: '#ef4444',
              strokeOpacity: 0.3,
            }}
          />
        ))}
        {route.length > 1 && (
          <Polyline
            path={route.map(([lat, lng]) => ({ lat, lng }))}
            options={{ strokeColor: '#22d3ee', strokeWeight: 4 }}
          />
        )}
        {activeInfo && (
          <InfoWindow
            position={{ lat: activeInfo.lat, lng: activeInfo.lng }}
            onCloseClick={() => setActiveInfo(null)}
          >
            <div className="text-slate-900 text-sm p-1">
              <strong>{activeInfo.name}</strong>
              <br />
              {activeInfo.distance} km · {activeInfo.etaLabel}
              <br />
              <a href={`tel:${activeInfo.phone}`}>{activeInfo.phone}</a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

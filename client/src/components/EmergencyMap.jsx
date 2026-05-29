import { useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, Polyline } from 'react-leaflet';
import L from 'leaflet';

const userIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const serviceColors = {
  hospital: '#22d3ee',
  trauma: '#a855f7',
  ambulance: '#ef4444',
  police: '#3b82f6',
  rescue: '#f59e0b',
};

function serviceIcon(type) {
  const color = serviceColors[type] || '#64748b';
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="background:${color};width:12px;height:12px;border-radius:50%;border:2px solid white"></div>`,
    iconSize: [12, 12],
    iconAnchor: [6, 6],
  });
}

export default function EmergencyMap({
  center = [12.9915, 80.2337],
  userPosition,
  services = [],
  heatmap = [],
  route = [],
  height = '400px',
  zoom = 13,
}) {
  const mapCenter = useMemo(() => {
    if (userPosition?.lat) return [userPosition.lat, userPosition.lng];
    return center;
  }, [userPosition, center]);

  useEffect(() => {
    delete L.Icon.Default.prototype._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
      iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
    });
  }, []);

  return (
    <div style={{ height }} className="rounded-2xl overflow-hidden border border-slate-700">
      <MapContainer center={mapCenter} zoom={zoom} style={{ height: '100%', width: '100%' }} scrollWheelZoom>
        <TileLayer attribution='&copy; OpenStreetMap' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {userPosition?.lat && (
          <Marker position={[userPosition.lat, userPosition.lng]} icon={userIcon}>
            <Popup>Your location (live)</Popup>
          </Marker>
        )}
        {services.map((s) => (
          <Marker key={s.id} position={[s.lat, s.lng]} icon={serviceIcon(s.type)}>
            <Popup>
              <strong>{s.name}</strong>
              <br />
              {s.distance} km · ETA {s.etaLabel}
              <br />
              <a href={`tel:${s.phone}`}>{s.phone}</a>
            </Popup>
          </Marker>
        ))}
        {heatmap.map((h, i) => (
          <Circle
            key={i}
            center={[h.lat, h.lng]}
            radius={800 * h.intensity}
            pathOptions={{ color: '#ef4444', fillColor: '#ef4444', fillOpacity: 0.15 }}
          />
        ))}
        {route.length > 1 && <Polyline positions={route} color="#22d3ee" weight={4} />}
      </MapContainer>
    </div>
  );
}

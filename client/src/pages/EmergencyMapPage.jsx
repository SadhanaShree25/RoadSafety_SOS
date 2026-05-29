import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Navigation, Share2, MapPin, RefreshCw } from 'lucide-react';
import MapView from '../components/MapView';
import { useGeolocation } from '../hooks/useGeolocation';
import { useEmergency } from '../context/EmergencyContext';
import { servicesApi, sosApi } from '../services/api';
import { INDIAN_SERVICES, enrichServices } from '../data/mockData';

export default function EmergencyMapPage() {
  const { position, refresh } = useGeolocation(true);
  const { activeAlert, triggerSOS, showToast } = useEmergency();
  const [services, setServices] = useState([]);
  const [filter, setFilter] = useState('all');
  const [route, setRoute] = useState([]);
  const [tick, setTick] = useState(0);

  const lat = position?.lat || 19.076;
  const lng = position?.lng || 72.8777;

  useEffect(() => {
    const type = filter === 'all' ? undefined : filter;
    servicesApi
      .nearby(lat, lng, type)
      .then(({ data }) => setServices(data.services))
      .catch(() => setServices(enrichServices(INDIAN_SERVICES, lat, lng)));
  }, [lat, lng, filter]);

  useEffect(() => {
    const interval = setInterval(() => setTick((t) => t + 1), 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!position || !activeAlert?._id) return;
    sosApi.location({
      sosAlertId: activeAlert._id,
      latitude: position.lat,
      longitude: position.lng,
    }).catch(() => {});
    setRoute((r) => [...r.slice(-40), [position.lat, position.lng]]);
  }, [position, activeAlert, tick]);

  const shareLocation = () => {
    const token = activeAlert?.shareToken || localStorage.getItem('roadsos_share_token');
    if (token) {
      navigator.clipboard.writeText(`${window.location.origin}/track/${token}`);
      showToast('Live location link copied!');
    } else {
      showToast('Press SOS first to generate tracking link');
    }
  };

  const types = [
    { id: 'all', label: 'All' },
    { id: 'hospital', label: 'Hospitals' },
    { id: 'trauma', label: 'Trauma' },
    { id: 'ambulance', label: 'Ambulance' },
    { id: 'police', label: 'Police' },
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-4 h-[calc(100vh-8rem)] min-h-[500px]">
      {/* Map — full area */}
      <div className="flex-1 glass rounded-2xl border border-white/10 overflow-hidden relative min-h-[300px]">
        <div className="absolute top-3 left-3 z-[1000] glass px-3 py-1.5 rounded-lg text-xs text-red-400 font-bold flex items-center gap-2">
          <span className="w-2 h-2 bg-red-500 rounded-full siren" />
          LIVE
        </div>
        <MapView height="100%" userPosition={position} services={services} route={route} zoom={13} />
      </div>

      {/* Sidebar */}
      <motion.aside
        initial={{ x: 20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="w-full lg:w-96 flex flex-col gap-4 shrink-0"
      >
        <div className="glass rounded-2xl p-4 border border-white/10">
          <h2 className="font-bold text-white flex items-center gap-2 mb-3">
            <MapPin className="text-red-500" size={20} />
            Your location
          </h2>
          <p className="text-slate-400 text-xs">Lat: {lat.toFixed(5)}</p>
          <p className="text-slate-400 text-xs mb-3">Lng: {lng.toFixed(5)}</p>
          <div className="flex gap-2">
            <button type="button" onClick={refresh} className="flex-1 py-2 glass rounded-lg text-xs text-cyan-400 flex items-center justify-center gap-1">
              <RefreshCw size={14} /> Refresh
            </button>
            <button type="button" onClick={shareLocation} className="flex-1 py-2 bg-cyan-600/80 rounded-lg text-xs font-bold flex items-center justify-center gap-1">
              <Share2 size={14} /> Share live
            </button>
          </div>
        </div>

        <div className="flex gap-1 overflow-x-auto scrollbar-hide">
          {types.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setFilter(t.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap ${
                filter === t.id ? 'bg-red-600 text-white' : 'glass text-slate-400'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          <p className="text-slate-500 text-xs uppercase tracking-wider">Nearest trauma centres</p>
          {services.slice(0, 8).map((s) => (
            <div key={s.id} className="glass rounded-xl p-3 border border-white/5">
              <p className="text-cyan-400 text-[10px] uppercase">{s.type} · {s.city || 'India'}</p>
              <p className="font-semibold text-white text-sm">{s.name}</p>
              <p className="text-slate-500 text-xs mt-1">
                {s.distance} km · ETA {s.etaLabel}
              </p>
              <div className="flex gap-2 mt-2">
                <a href={`tel:${s.phone}`} className="flex-1 py-1.5 bg-green-600/20 rounded-lg text-green-400 text-xs flex items-center justify-center gap-1">
                  <Phone size={14} /> Call
                </a>
                <a href={s.directionsUrl} target="_blank" rel="noreferrer" className="flex-1 py-1.5 bg-blue-600/20 rounded-lg text-blue-400 text-xs flex items-center justify-center gap-1">
                  <Navigation size={14} /> Go
                </a>
              </div>
            </div>
          ))}
        </div>

        <button type="button" onClick={() => triggerSOS('manual')} className="w-full py-4 bg-red-600 rounded-xl font-bold sos-pulse">
          EMERGENCY SOS
        </button>
      </motion.aside>
    </div>
  );
}

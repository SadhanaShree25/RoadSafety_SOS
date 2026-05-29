import { motion, AnimatePresence } from 'framer-motion';
import { Copy, MapPin, CheckCircle, X, Phone, Clock, Hospital } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useEmergency } from '../context/EmergencyContext';
import { INDIAN_SERVICES, enrichServices } from '../data/mockData';

export default function SOSResultModal() {
  const { sosModal, closeSosModal } = useEmergency();
  const [copied, setCopied] = useState(false);
  const [nearby, setNearby] = useState([]);

  useEffect(() => {
    if (!sosModal?.open || !sosModal?.alert) return;
    const lat = sosModal.alert.latitude || 19.076;
    const lng = sosModal.alert.longitude || 72.8777;
    setNearby(enrichServices(INDIAN_SERVICES, lat, lng).slice(0, 4));
  }, [sosModal?.open, sosModal?.alert]);

  if (!sosModal?.open) return null;

  const { alert, offline, message } = sosModal;
  const token = alert?.shareToken;
  const trackUrl = token ? `${window.location.origin}/track/${token}` : null;

  const copyLink = () => {
    if (trackUrl) {
      navigator.clipboard.writeText(trackUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[250] flex items-end sm:items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="glass rounded-2xl p-6 max-w-lg w-full text-white border border-red-500/50 shadow-2xl shadow-red-900/30 max-h-[90vh] overflow-y-auto"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="text-green-400" size={28} />
              <div>
                <h3 className="text-xl font-bold text-red-400">SOS Alert Sent</h3>
                <p className="text-slate-500 text-xs">Contacts notified · Location shared</p>
              </div>
            </div>
            <button type="button" onClick={closeSosModal} className="text-slate-500 hover:text-white">
              <X size={22} />
            </button>
          </div>

          {message && <p className="text-amber-300 text-sm mb-3 p-2 rounded-lg bg-amber-950/40">{message}</p>}
          {offline && <p className="text-amber-400 text-xs mb-3">Offline mode — SMS queued when online</p>}

          <div className="glass rounded-xl p-4 mb-4 border border-white/10 space-y-1 text-sm">
            <p><span className="text-slate-500">Live location:</span> {alert?.latitude?.toFixed(5)}, {alert?.longitude?.toFixed(5)}</p>
            <p><span className="text-slate-500">Time:</span> {new Date().toLocaleString()}</p>
          </div>

          <p className="text-cyan-400 font-semibold text-sm mb-2 flex items-center gap-2">
            <Hospital size={16} /> Nearest help
          </p>
          <div className="space-y-2 mb-4">
            {nearby.map((h) => (
              <div key={h.id} className="flex justify-between items-center glass rounded-lg p-3 border border-white/5 text-sm">
                <div>
                  <p className="font-medium text-white">{h.name}</p>
                  <p className="text-slate-500 text-xs flex items-center gap-2">
                    <Clock size={12} /> {h.distance} km · ETA {h.etaLabel}
                  </p>
                </div>
                <a href={`tel:${h.phone}`} className="p-2 bg-green-600/20 rounded-lg text-green-400">
                  <Phone size={16} />
                </a>
              </div>
            ))}
          </div>

          {trackUrl && (
            <div className="mb-4 flex gap-2">
              <input readOnly value={trackUrl} className="flex-1 text-xs bg-black/40 border border-white/10 rounded-lg px-2 py-2 text-cyan-300" />
              <button type="button" onClick={copyLink} className="px-3 py-2 bg-cyan-600 rounded-lg text-sm font-medium flex items-center gap-1">
                <Copy size={14} /> {copied ? 'OK' : 'Copy'}
              </button>
            </div>
          )}

          <Link
            to="/map"
            onClick={closeSosModal}
            className="flex items-center justify-center gap-2 w-full py-4 bg-red-600 rounded-xl font-bold hover:bg-red-500"
          >
            <MapPin size={18} /> Open Emergency Map
          </Link>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

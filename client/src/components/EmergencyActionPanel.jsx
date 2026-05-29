import { Link } from 'react-router-dom';
import { AlertTriangle, Phone, Share2, Users, Car } from 'lucide-react';
import { useEmergency } from '../context/EmergencyContext';

export default function EmergencyActionPanel() {
  const { triggerSOS, simulateAccident, activeAlert, showToast } = useEmergency();

  const shareLocation = () => {
    const token = activeAlert?.shareToken || localStorage.getItem('roadsos_share_token');
    if (token) {
      const url = `${window.location.origin}/track/${token}`;
      navigator.clipboard.writeText(url);
      showToast('Family tracking link copied!');
    } else {
      showToast('Press SOS first to generate a share link');
    }
  };

  return (
    <div className="glass rounded-2xl p-5 border border-red-500/30 h-full flex flex-col">
      <p className="text-red-400 font-bold text-sm uppercase tracking-wider mb-4">Emergency actions</p>

      <button
        type="button"
        onClick={() => triggerSOS('manual')}
        className="w-full py-5 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-bold text-xl sos-pulse flex items-center justify-center gap-3 mb-4 shadow-lg shadow-red-900/50"
      >
        <AlertTriangle size={28} />
        SOS
      </button>

      <div className="space-y-2 flex-1">
        <a
          href="tel:108"
          className="flex items-center gap-3 w-full py-3 px-4 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-white text-sm font-medium border border-slate-700"
        >
          <Phone className="text-green-400" size={20} />
          Call ambulance (108)
        </a>
        <button
          type="button"
          onClick={shareLocation}
          className="flex items-center gap-3 w-full py-3 px-4 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-white text-sm font-medium border border-slate-700"
        >
          <Share2 className="text-cyan-400" size={20} />
          Share location
        </button>
        <Link
          to="/contacts"
          className="flex items-center gap-3 w-full py-3 px-4 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-white text-sm font-medium border border-slate-700"
        >
          <Users className="text-amber-400" size={20} />
          Alert family (contacts)
        </Link>
        <button
          type="button"
          onClick={simulateAccident}
          className="flex items-center gap-3 w-full py-3 px-4 rounded-xl bg-orange-950/50 hover:bg-orange-900/50 text-orange-200 text-sm font-medium border border-orange-500/40 mt-2"
        >
          <Car size={20} />
          Simulate accident (demo)
        </button>
      </div>
    </div>
  );
}

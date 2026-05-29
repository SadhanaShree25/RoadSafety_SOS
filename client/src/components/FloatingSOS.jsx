import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';
import { useEmergency } from '../context/EmergencyContext';
import { useState } from 'react';

/** Large floating EMERGENCY SOS — bottom-right, always visible in app */
export default function FloatingSOS() {
  const { triggerSOS, simulateAccident } = useEmergency();
  const [loading, setLoading] = useState(false);

  const handleSOS = async () => {
    if (!window.confirm('Send EMERGENCY SOS?\nYour live location will be shared.')) return;
    setLoading(true);
    try {
      await triggerSOS('manual');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-[60] flex flex-col items-end gap-2 safe-bottom"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', delay: 0.3 }}
    >
      <motion.button
        type="button"
        onClick={handleSOS}
        disabled={loading}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="group relative flex items-center gap-2 px-6 py-4 bg-red-600 hover:bg-red-500 text-white font-black rounded-2xl shadow-2xl shadow-red-600/50 sos-pulse disabled:opacity-70 border-2 border-red-400"
      >
        <AlertTriangle size={24} className="shrink-0" />
        <span className="text-sm sm:text-base tracking-wide">
          {loading ? 'SENDING...' : 'EMERGENCY SOS'}
        </span>
      </motion.button>
      <button
        type="button"
        onClick={simulateAccident}
        className="text-[10px] sm:text-xs text-slate-500 hover:text-orange-400 bg-black/60 px-3 py-1 rounded-full border border-white/10"
      >
        Simulate accident
      </button>
    </motion.div>
  );
}

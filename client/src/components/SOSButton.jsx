import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';
import { useEmergency } from '../context/EmergencyContext';

export default function SOSButton({ compact = false }) {
  const { triggerSOS } = useEmergency();
  const [loading, setLoading] = useState(false);

  const handleSOS = async () => {
    if (!window.confirm('Send EMERGENCY SOS?\n\nYour location will be shared with emergency contacts.')) {
      return;
    }
    setLoading(true);
    try {
      await triggerSOS('manual');
      if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission();
      }
    } finally {
      setLoading(false);
    }
  };

  if (compact) {
    return (
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={handleSOS}
        disabled={loading}
        title="Send emergency SOS"
        className="px-4 py-2 bg-red-600 text-white rounded-full text-sm font-bold sos-pulse flex items-center gap-2 disabled:opacity-60"
      >
        <AlertTriangle size={16} />
        {loading ? '...' : 'SOS'}
      </motion.button>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.92 }}
      onClick={handleSOS}
      disabled={loading}
      title="Emergency SOS — tap to send help"
      className="w-16 h-16 rounded-full bg-red-600 text-white font-bold shadow-lg sos-pulse flex items-center justify-center disabled:opacity-60"
      aria-label="Emergency SOS"
    >
      {loading ? '...' : 'SOS'}
    </motion.button>
  );
}

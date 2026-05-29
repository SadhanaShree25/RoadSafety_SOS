import { motion, AnimatePresence } from 'framer-motion';
import { WifiOff } from 'lucide-react';
import { useEmergency } from '../context/EmergencyContext';

export default function OfflineBanner() {
  const { offlineMode } = useEmergency();

  return (
    <AnimatePresence>
      {offlineMode && (
        <motion.div
          initial={{ y: -50 }}
          animate={{ y: 0 }}
          exit={{ y: -50 }}
          className="fixed top-0 left-0 right-0 z-[150] bg-amber-600 text-black text-center py-2 text-sm font-semibold flex items-center justify-center gap-2"
        >
          <WifiOff size={16} />
          Offline emergency mode activated — alerts saved locally & SMS queued
        </motion.div>
      )}
    </AnimatePresence>
  );
}

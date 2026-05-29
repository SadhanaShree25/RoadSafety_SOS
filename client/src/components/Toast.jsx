import { motion, AnimatePresence } from 'framer-motion';
import { useEmergency } from '../context/EmergencyContext';

export default function Toast() {
  const { toast } = useEmergency();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed top-20 left-1/2 -translate-x-1/2 z-[300] max-w-sm w-[calc(100%-2rem)] px-4 py-3 rounded-xl bg-slate-800 border border-cyan-500/50 text-white text-sm shadow-lg text-center"
        >
          {toast}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

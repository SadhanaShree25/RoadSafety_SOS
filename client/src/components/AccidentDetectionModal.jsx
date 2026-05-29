import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertOctagon } from 'lucide-react';
import { useEmergency } from '../context/EmergencyContext';
import { playSiren } from '../utils/sirenSound';

export default function AccidentDetectionModal() {
  const { detectionModal, cancelDetection, confirmAccidentSOS } = useEmergency();

  useEffect(() => {
    if (detectionModal) playSiren();
  }, [detectionModal?.seconds === 10]);

  const sendHelpNow = () => confirmAccidentSOS();

  return (
    <AnimatePresence>
      {detectionModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center emergency-alert-bg p-4"
        >
          <motion.div
            initial={{ scale: 0.85 }}
            animate={{ scale: 1 }}
            className="emergency-blink-border rounded-3xl p-8 max-w-md w-full text-center bg-slate-950 shadow-2xl"
          >
            <AlertOctagon className="w-24 h-24 text-red-500 mx-auto mb-4 siren" />
            <p className="text-red-400 font-bold uppercase tracking-widest text-sm mb-1">⚠ Accident Detected</p>
            <h2 className="text-3xl font-bold text-white mb-2">Possible Crash!</h2>
            <p className="text-red-200 text-sm mb-6">{detectionModal.detection?.reason}</p>

            <p className="text-slate-300 text-sm mb-2">Emergency SOS sending in</p>
            <p className="text-7xl font-mono font-black text-red-500 mb-8 tabular-nums">
              {detectionModal.seconds}
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={cancelDetection}
                className="flex-1 py-4 rounded-xl bg-slate-800 text-white font-bold border border-slate-600 hover:bg-slate-700"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={sendHelpNow}
                className="flex-1 py-4 rounded-xl bg-red-600 text-white font-bold hover:bg-red-500 sos-pulse"
              >
                Send Help
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

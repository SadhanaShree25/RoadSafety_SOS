import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, AlertTriangle, Car, Mic, MapPin, Brain, Users, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEmergency } from '../context/EmergencyContext';
import VoiceSOSControl from './VoiceSOSControl';

const STEPS = [
  {
    num: 1,
    title: 'Emergency SOS (most important)',
    icon: AlertTriangle,
    color: 'border-red-500 bg-red-950/30',
    body: 'Tap the red SOS button (top-right or bottom on phone). Your GPS location is sent to emergency contacts.',
    action: 'sos',
  },
  {
    num: 2,
    title: 'Test crash detection',
    icon: Car,
    color: 'border-orange-500 bg-orange-950/30',
    body: 'Click the button below. A 10-second countdown appears. Press "I\'m OK" to cancel, or wait for auto-SOS.',
    action: 'crash',
  },
  {
    num: 3,
    title: 'Voice SOS',
    icon: Mic,
    color: 'border-purple-500 bg-purple-950/30',
    body: 'Turn on voice listening, then say "Help" or "Emergency" (English) or "உதவி" (Tamil).',
    action: 'voice',
  },
  {
    num: 4,
    title: 'Find hospitals & 108',
    icon: MapPin,
    color: 'border-cyan-500 bg-cyan-950/30',
    body: 'After SOS, open Emergency Map to see nearby hospitals, ambulances, and police with call buttons.',
    link: '/map',
  },
  {
    num: 5,
    title: 'AI injury check',
    icon: Brain,
    color: 'border-violet-500 bg-violet-950/30',
    body: 'Upload an accident photo to get severity (Minor → Critical) and what to do next.',
    link: '/ai-severity',
  },
  {
    num: 6,
    title: 'Add family contacts',
    icon: Users,
    color: 'border-green-500 bg-green-950/30',
    body: 'Add spouse/parent phone numbers so they get alerts when you press SOS.',
    link: '/contacts',
  },
];

export default function QuickStartGuide() {
  const [open, setOpen] = useState(true);
  const { simulateAccident, triggerSOS } = useEmergency();

  return (
    <div className="rounded-2xl border-2 border-cyan-500/40 bg-gradient-to-br from-cyan-950/40 to-slate-900 overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4 sm:p-5 text-left hover:bg-white/5 transition"
      >
        <div className="flex items-center gap-3">
          <HelpCircle className="text-cyan-400 shrink-0" size={28} />
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white">How to use RoadSoS AI</h2>
            <p className="text-slate-400 text-sm">Tap to expand — follow steps 1 → 6</p>
          </div>
        </div>
        <ChevronDown className={`text-cyan-400 transition shrink-0 ${open ? 'rotate-180' : ''}`} size={24} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-4 pb-5 sm:px-5 space-y-3"
          >
            {STEPS.map((step) => (
              <div key={step.num} className={`rounded-xl border p-4 ${step.color}`}>
                <div className="flex gap-3">
                  <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-bold text-cyan-300 shrink-0">
                    {step.num}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <step.icon size={18} className="text-white" />
                      <h3 className="font-semibold text-white text-sm sm:text-base">{step.title}</h3>
                    </div>
                    <p className="text-slate-300 text-sm mb-3">{step.body}</p>
                    {step.action === 'sos' && (
                      <button
                        type="button"
                        onClick={() => triggerSOS('manual')}
                        className="w-full sm:w-auto px-6 py-3 bg-red-600 rounded-xl font-bold text-white sos-pulse"
                      >
                        Try SOS Now
                      </button>
                    )}
                    {step.action === 'crash' && (
                      <button
                        type="button"
                        onClick={simulateAccident}
                        className="w-full sm:w-auto px-6 py-3 bg-orange-600 rounded-xl font-bold text-white"
                      >
                        Simulate Accident (10 sec countdown)
                      </button>
                    )}
                    {step.action === 'voice' && <VoiceSOSControl />}
                    {step.link && (
                      <Link to={step.link} className="inline-block px-4 py-2 bg-cyan-600/80 rounded-lg text-sm font-medium text-white">
                        Open page →
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

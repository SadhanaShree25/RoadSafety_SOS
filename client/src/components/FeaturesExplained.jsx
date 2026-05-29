import { motion } from 'framer-motion';

const FEATURES = [
  {
    emoji: '🚨',
    title: 'AI Accident Detection',
    problem: 'Victim may be unconscious and cannot call for help.',
    benefit: 'Phone senses crash → emergency popup → auto-SOS in 10 seconds.',
    example: 'Bike crashes → sudden movement → app reacts automatically.',
  },
  {
    emoji: '📞',
    title: 'SOS Emergency Button',
    problem: 'During panic, users cannot explain location quickly.',
    benefit: 'One tap shares GPS, message, and alerts contacts instantly.',
    example: 'Press SOS → family sees emergency near your location.',
  },
  {
    emoji: '📍',
    title: 'Live Location Tracking',
    problem: 'Family and police do not know where the victim is.',
    benefit: 'Live map + shareable link for family to track you.',
    example: 'Mother opens tracking link → sees son’s live location.',
  },
  {
    emoji: '🏥',
    title: 'Nearby Hospital Finder',
    problem: 'People waste time searching for nearest hospital or 108.',
    benefit: 'Shows hospitals, trauma centres, ambulance, police with ETA.',
    example: 'Apollo Hospital 2 km · Ambulance 5 min away.',
  },
  {
    emoji: '🧠',
    title: 'AI Severity Prediction',
    problem: 'Responders don’t know how serious the accident is.',
    benefit: 'Upload photo → Minor to Critical + recommended action.',
    example: 'AI: “Critical injury risk — immediate ambulance required.”',
  },
  {
    emoji: '🎤',
    title: 'Voice Activated SOS',
    problem: 'User injured and cannot type on phone.',
    benefit: 'Say “Help” or “Emergency” (English/Tamil) → SOS starts.',
    example: '“Help accident” → emergency process begins hands-free.',
  },
  {
    emoji: '📴',
    title: 'Offline Emergency Mode',
    problem: 'Poor network in highways and rural areas.',
    benefit: 'Saves location locally and queues SMS when offline.',
    example: 'No internet → app stores GPS and prepares SMS alert.',
  },
  {
    emoji: '👨‍👩‍👧',
    title: 'Emergency Contacts',
    problem: 'Cannot search contacts during emergency.',
    benefit: 'Family & friends stored — alerted instantly on SOS.',
    example: 'Mother, brother, friend notified automatically.',
  },
  {
    emoji: '📊',
    title: 'Analytics Dashboard',
    problem: 'No awareness of accident-prone areas.',
    benefit: 'Heatmaps, SOS stats, dangerous zones for planning.',
    example: '“High accident zone near highway” on dashboard.',
  },
  {
    emoji: '💬',
    title: 'AI Safety Assistant',
    problem: 'People don’t know first aid after an accident.',
    benefit: 'Chatbot gives first aid, safety, emergency steps.',
    example: '“How to help unconscious person?” → step-by-step help.',
  },
];

export default function FeaturesExplained({ compact = false }) {
  return (
    <section className={compact ? 'py-12' : 'py-20'} id="features">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-3">
          10 Features — Explained Clearly
        </h2>
        <p className="text-slate-400 text-center mb-12 max-w-2xl mx-auto">
          Each feature solves a real emergency problem and helps save lives faster.
        </p>
        <div className="grid md:grid-cols-2 gap-5">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl p-6 border border-slate-800 hover:border-red-500/40 transition"
            >
              <div className="flex items-start gap-4">
                <span className="text-4xl">{f.emoji}</span>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                  <p className="text-red-300/90 text-xs font-semibold uppercase mb-1">Problem</p>
                  <p className="text-slate-400 text-sm mb-2">{f.problem}</p>
                  <p className="text-cyan-400/90 text-xs font-semibold uppercase mb-1">Benefit</p>
                  <p className="text-slate-300 text-sm mb-2">{f.benefit}</p>
                  <p className="text-slate-500 text-xs italic border-l-2 border-red-500 pl-2">{f.example}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, MapPin, Brain, Mic, Hospital, WifiOff, Radio, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import MapGridBackground from '../components/MapGridBackground';
import AccidentDetectionModal from '../components/AccidentDetectionModal';
import SOSResultModal from '../components/SOSResultModal';
import Toast from '../components/Toast';
import { useEmergency } from '../context/EmergencyContext';
import { LIVE_STATS, FEATURES_GRID, MOCK_INCIDENT } from '../data/mockData';

const ICONS = { Zap, MapPin, Brain, Mic, Hospital, WifiOff };

export default function Landing() {
  const { simulateAccident } = useEmergency();

  return (
    <div className="min-h-screen bg-[#030712] text-white overflow-x-hidden">
      <Navbar />
      <AccidentDetectionModal />
      <SOSResultModal />
      <Toast />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center pt-20 pb-16 px-4">
        <MapGridBackground />
        <div className="relative max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <motion.div
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-red-500/30 text-red-400 text-sm mb-6"
            >
              <Radio size={14} className="siren" />
              {MOCK_INCIDENT.message} · {MOCK_INCIDENT.time}
            </motion.div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] mb-4">
              Every Second
              <br />
              <span className="text-red-500">Saves a Life</span>
            </h1>
            <p className="text-xl sm:text-2xl text-slate-400 mb-8 font-light">
              AI-Powered Road Accident Response
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-red-600 rounded-xl font-bold text-lg hover:bg-red-500 sos-pulse shadow-xl shadow-red-900/40"
              >
                Launch App <ArrowRight size={20} />
              </Link>
              <button
                type="button"
                onClick={simulateAccident}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 glass rounded-xl font-bold text-lg border border-orange-500/50 text-orange-200 hover:bg-orange-950/30"
              >
                Simulate Accident
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="glass rounded-2xl p-6 border border-white/10"
          >
            <div className="aspect-video rounded-xl bg-gradient-to-br from-red-950/50 to-slate-900 flex flex-col items-center justify-center border border-red-500/20">
              <div className="w-20 h-20 rounded-full bg-red-600/30 flex items-center justify-center sos-pulse mb-4">
                <span className="text-4xl">🚨</span>
              </div>
              <p className="text-white font-bold text-lg">Emergency Command Center</p>
              <p className="text-slate-500 text-sm mt-2">Live map · SOS · AI triage</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="py-16 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {LIVE_STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center glass rounded-2xl p-6 border border-white/10"
            >
              <p className="text-3xl sm:text-4xl font-black text-cyan-400">{s.value}</p>
              <p className="text-slate-500 text-sm mt-2">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">Platform Features</h2>
          <p className="text-slate-500 text-center mb-12 max-w-xl mx-auto">
            End-to-end emergency response built for Indian roads
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES_GRID.map(({ icon, title, desc }, i) => {
              const Icon = ICONS[icon] || Zap;
              return (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -4 }}
                  className="glass rounded-2xl p-6 border border-white/10 hover:border-red-500/40 transition"
                >
                  <Icon className="text-red-500 mb-4" size={32} />
                  <h3 className="font-bold text-lg text-white mb-2">{title}</h3>
                  <p className="text-slate-400 text-sm">{desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="about" className="py-20 px-4 text-center">
        <Link to="/login" className="inline-flex px-12 py-5 bg-red-600 rounded-2xl font-black text-xl hover:bg-red-500 sos-pulse">
          Launch RoadSoS AI
        </Link>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-slate-600 text-sm">
        RoadSoS AI © 2026 · Mumbai · Pune · Chennai · Every Second Saves a Life
      </footer>
    </div>
  );
}

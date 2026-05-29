import { Link, useLocation, Outlet, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, Map, Brain, Users, BarChart3, MessageCircle, Bell, LogOut, Menu, X, AlertCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useEmergency } from '../context/EmergencyContext';
import AccidentDetectionModal from './AccidentDetectionModal';
import OfflineBanner from './OfflineBanner';
import SOSResultModal from './SOSResultModal';
import Toast from './Toast';
import FloatingSOS from './FloatingSOS';
import PageTransition from './PageTransition';

const nav = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/map', icon: Map, label: 'Live Map' },
  { to: '/ai-severity', icon: Brain, label: 'AI Analysis' },
  { to: '/contacts', icon: Users, label: 'Contacts' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/assistant', icon: MessageCircle, label: 'Assistant' },
];

export function ProtectedLayout() {
  const { isAuthenticated, loading, logout, user } = useAuth();
  const { activeAlert } = useEmergency();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#030712] gap-4">
        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }} className="w-14 h-14 border-4 border-red-500 border-t-transparent rounded-full" />
        <p className="text-slate-500 text-sm">Loading RoadSoS AI...</p>
      </div>
    );
  }

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return (
    <div className="min-h-screen bg-[#030712] text-white flex">
      <OfflineBanner />
      <AccidentDetectionModal />
      <SOSResultModal />
      <Toast />
      <FloatingSOS />

      <aside className="hidden lg:flex flex-col w-56 border-r border-white/10 bg-black/40 backdrop-blur-xl fixed h-full z-40">
        <Link to="/dashboard" className="p-5 border-b border-white/10">
          <span className="text-lg font-black">
            <span className="text-red-500">Road</span>SoS <span className="text-cyan-400 text-xs">AI</span>
          </span>
        </Link>
        <nav className="flex-1 py-4 px-3 space-y-1">
          {nav.map(({ to, icon: Icon, label }) => (
            <Link
              key={to}
              to={to}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                location.pathname === to ? 'bg-red-600/20 text-red-400 border border-red-500/30' : 'text-slate-500 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon size={20} />
              {label}
            </Link>
          ))}
        </nav>
        <button type="button" onClick={logout} className="m-3 flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-red-400 rounded-xl text-sm">
          <LogOut size={18} /> Logout
        </button>
      </aside>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/80" onClick={() => setMobileOpen(false)}>
          <aside className="w-64 h-full bg-[#030712] p-4 border-r border-white/10" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between mb-6">
              <span className="font-black text-red-500">RoadSoS AI</span>
              <button type="button" onClick={() => setMobileOpen(false)}><X /></button>
            </div>
            {nav.map(({ to, icon: Icon, label }) => (
              <Link key={to} to={to} onClick={() => setMobileOpen(false)} className="flex items-center gap-3 py-3 text-slate-300">
                <Icon size={20} /> {label}
              </Link>
            ))}
          </aside>
        </div>
      )}

      <main className="flex-1 lg:ml-56 min-h-screen flex flex-col pb-24">
        <header className="sticky top-0 z-30 flex items-center gap-4 px-4 py-3 border-b border-white/10 bg-[#030712]/80 backdrop-blur-xl">
          <button type="button" className="lg:hidden" onClick={() => setMobileOpen(true)}><Menu /></button>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-white truncate">{user?.name}</p>
            <p className="text-slate-600 text-xs truncate">{user?.email}</p>
          </div>
          <div className={`hidden sm:flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold ${activeAlert ? 'bg-red-600/30 text-red-400 border border-red-500 siren' : 'bg-green-950/40 text-green-500 border border-green-500/20'}`}>
            <AlertCircle size={14} />
            {activeAlert ? 'EMERGENCY' : 'Safe'}
          </div>
          <button type="button" className="relative p-2 text-slate-500 hover:text-white">
            <Bell size={22} />
            {activeAlert && <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full siren" />}
          </button>
        </header>

        <div className="flex-1 p-4 lg:p-6 overflow-x-hidden">
          <PageTransition key={location.pathname}>
            <Outlet />
          </PageTransition>
        </div>
      </main>
    </div>
  );
}

import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';

const links = [
  { href: '#features', label: 'Features' },
  { href: '#stats', label: 'Stats' },
  { href: '#about', label: 'About' },
];

export default function Navbar() {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Shield className="text-red-500" size={28} />
          <span className="font-bold text-lg">
            <span className="text-red-500">Road</span>
            <span className="text-white">SoS</span>
            <span className="text-cyan-400 text-xs ml-1">AI</span>
          </span>
        </Link>

        {isLanding && (
          <div className="hidden md:flex gap-8">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-slate-400 hover:text-white text-sm font-medium transition">
                {l.label}
              </a>
            ))}
          </div>
        )}

        <div className="flex gap-3">
          <Link to="/login" className="text-slate-300 hover:text-white text-sm font-medium px-3 py-2">
            Login
          </Link>
          <Link
            to="/login"
            className="px-5 py-2.5 bg-red-600 hover:bg-red-500 rounded-lg text-white text-sm font-bold transition shadow-lg shadow-red-900/30"
          >
            Launch App
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertTriangle, Hospital, MapPin, Zap, Bell } from 'lucide-react';
import MapView from '../components/MapView';
import EmergencyActionPanel from '../components/EmergencyActionPanel';
import { useGeolocation } from '../hooks/useGeolocation';
import { useEmergency } from '../context/EmergencyContext';
import { analyticsApi, sosApi, servicesApi } from '../services/api';
import { INDIAN_SERVICES, enrichServices } from '../data/mockData';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

export default function Dashboard() {
  const { activeAlert, setActiveAlert } = useEmergency();
  const { position } = useGeolocation(true);
  const [stats, setStats] = useState(null);
  const [services, setServices] = useState([]);
  const [zones, setZones] = useState([]);

  const lat = position?.lat || 19.076;
  const lng = position?.lng || 72.8777;

  useEffect(() => {
    analyticsApi.dashboard().then(({ data }) => {
      setStats(data.stats);
      setZones(data.dangerousZones?.slice(0, 5) || []);
    }).catch(() => setStats({ sosActivations: 156, activeEmergencies: 0, avgResponseMinutes: 4, totalIncidents: 248 }));
    sosApi.active().then(({ data }) => data.alerts?.[0] && setActiveAlert(data.alerts[0])).catch(() => {});
  }, [setActiveAlert]);

  useEffect(() => {
    servicesApi.nearby(lat, lng).then(({ data }) => setServices(data.services?.slice(0, 10) || [])).catch(() => setServices(enrichServices(INDIAN_SERVICES, lat, lng).slice(0, 10)));
  }, [lat, lng]);

  const cards = [
    { icon: AlertTriangle, label: 'Active Alerts', value: stats?.activeEmergencies ?? 0, color: 'text-red-500' },
    { icon: Hospital, label: 'Nearby Hospitals', value: services.filter((s) => ['hospital', 'trauma'].includes(s.type)).length, color: 'text-cyan-400' },
    { icon: MapPin, label: 'Live Tracking', value: activeAlert ? 'ON' : 'Ready', color: 'text-green-400' },
    { icon: Zap, label: 'Response Time', value: stats ? `${stats.avgResponseMinutes}m` : '4m', color: 'text-amber-400' },
  ];

  return (
    <div className="space-y-4">
      {activeAlert && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3 p-3 rounded-xl bg-red-600/20 border border-red-500 siren">
          <Bell className="text-red-400" />
          <span className="text-red-400 font-bold text-sm flex-1">EMERGENCY ACTIVE</span>
          <Link to="/map" className="text-xs bg-red-600 px-3 py-1 rounded-lg font-bold text-white">View map</Link>
        </motion.div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {cards.map((c, i) => (
          <motion.div key={c.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass rounded-2xl p-4 border border-white/10">
            <c.icon className={`${c.color} mb-2`} size={22} />
            <p className="text-2xl font-black text-white">{c.value}</p>
            <p className="text-slate-500 text-xs">{c.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 glass rounded-2xl border border-white/10 overflow-hidden h-[min(480px,60vh)]">
          <div className="p-3 border-b border-white/10 flex justify-between items-center">
            <h2 className="font-bold text-white text-sm">Live Emergency Map</h2>
            <span className="text-[10px] text-red-400 font-bold flex items-center gap-1"><span className="w-1.5 h-1.5 bg-red-500 rounded-full siren" /> LIVE</span>
          </div>
          <div className="h-[calc(100%-3rem)]">
            <MapView height="100%" userPosition={position} services={services} zoom={11} />
          </div>
        </div>
        <div className="h-[min(480px,60vh)]">
          <EmergencyActionPanel />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="glass rounded-2xl p-4 border border-white/10">
          <h3 className="text-white font-semibold text-sm mb-3">Dangerous zones</h3>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={zones.length ? zones : [{ zone: 'Mumbai', risk: 92 }]}>
                <XAxis dataKey="zone" tick={{ fill: '#64748b', fontSize: 9 }} interval={0} angle={-15} textAnchor="end" height={50} />
                <YAxis tick={{ fill: '#64748b' }} />
                <Tooltip contentStyle={{ background: '#030712', border: '1px solid #333' }} />
                <Bar dataKey="risk" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="glass rounded-2xl p-4 border border-white/10 flex flex-col justify-center">
          <h3 className="text-white font-semibold text-sm mb-3">SOS overview</h3>
          <p className="text-4xl font-black text-red-500">{stats?.sosActivations ?? 0}</p>
          <p className="text-slate-500 text-sm">total SOS triggered</p>
          <Link to="/analytics" className="mt-4 text-cyan-400 text-sm hover:underline">Full analytics →</Link>
        </div>
      </div>
    </div>
  );
}

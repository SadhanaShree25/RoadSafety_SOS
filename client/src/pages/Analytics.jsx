import { useEffect, useState } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import MapView from '../components/MapView';
import { analyticsApi } from '../services/api';

const COLORS = ['#ef4444', '#22d3ee', '#a855f7', '#f59e0b'];

export default function Analytics() {
  const [data, setData] = useState(null);

  useEffect(() => {
    analyticsApi.dashboard().then(({ data: d }) => setData(d)).catch(() => {
      setData({
        stats: { totalIncidents: 248, sosActivations: 156, avgResponseMinutes: 4, livesPotentiallySaved: 132 },
        charts: {
          byType: [{ label: 'manual', value: 45 }, { label: 'auto', value: 38 }, { label: 'voice', value: 22 }],
          monthly: [{ month: 'Jan', incidents: 18 }, { month: 'Feb', incidents: 24 }, { month: 'Mar', incidents: 31 }],
        },
        heatmap: [
          { lat: 19.076, lng: 72.8777, intensity: 0.9, zone: 'Mumbai Western Express' },
          { lat: 18.5204, lng: 73.8567, intensity: 0.75, zone: 'Pune Highway' },
          { lat: 13.0827, lng: 80.2707, intensity: 0.85, zone: 'Chennai OMR' },
        ],
        dangerousZones: [
          { zone: 'Mumbai Western Express Highway', risk: 92 },
          { zone: 'Pune Bangalore Highway', risk: 78 },
          { zone: 'Chennai IT Corridor', risk: 85 },
        ],
      });
    });
  }, []);

  if (!data) return <div className="text-slate-500 animate-pulse">Loading analytics...</div>;

  const { stats, charts, heatmap, dangerousZones } = data;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Analytics Dashboard</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass rounded-2xl p-6 border border-white/10 col-span-2 lg:col-span-1">
          <p className="text-slate-500 text-xs uppercase">Total SOS</p>
          <p className="text-5xl font-black text-red-500 mt-2">{stats.sosActivations}</p>
        </div>
        <div className="glass rounded-2xl p-6 border border-white/10">
          <p className="text-slate-500 text-xs uppercase">Avg response</p>
          <p className="text-4xl font-black text-cyan-400 mt-2">{stats.avgResponseMinutes}m</p>
        </div>
        <div className="glass rounded-2xl p-6 border border-white/10">
          <p className="text-slate-500 text-xs uppercase">Incidents</p>
          <p className="text-4xl font-black text-white mt-2">{stats.totalIncidents}</p>
        </div>
        <div className="glass rounded-2xl p-6 border border-white/10">
          <p className="text-slate-500 text-xs uppercase">Lives impacted</p>
          <p className="text-4xl font-black text-green-400 mt-2">{stats.livesPotentiallySaved}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass rounded-2xl p-4 border border-white/10">
          <h3 className="text-white font-semibold mb-4">Monthly incidents</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={charts.monthly}>
                <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} />
                <YAxis tick={{ fill: '#64748b' }} />
                <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #334155' }} />
                <Bar dataKey="incidents" fill="#ef4444" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="glass rounded-2xl p-4 border border-white/10">
          <h3 className="text-white font-semibold mb-4">SOS by type</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={charts.byType} dataKey="value" nameKey="label" cx="50%" cy="50%" outerRadius={80} label>
                  {charts.byType?.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="glass rounded-2xl p-4 border border-white/10">
        <h3 className="text-white font-semibold mb-3">Accident heatmap</h3>
        <MapView height="280px" heatmap={heatmap} zoom={6} center={[15, 77]} />
      </div>

      <div className="glass rounded-2xl p-4 border border-white/10">
        <h3 className="text-white font-semibold mb-4">Most dangerous zones</h3>
        <ul className="space-y-3">
          {dangerousZones.map((z, i) => (
            <li key={z.zone} className="flex items-center gap-4">
              <span className="text-red-500 font-bold w-6">{i + 1}</span>
              <div className="flex-1">
                <p className="text-white text-sm">{z.zone}</p>
                <div className="h-2 bg-slate-800 rounded-full mt-1 overflow-hidden">
                  <div className="h-full bg-red-600 rounded-full" style={{ width: `${z.risk}%` }} />
                </div>
              </div>
              <span className="text-red-400 font-bold text-sm">{z.risk}%</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

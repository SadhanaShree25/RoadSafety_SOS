import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import MapView from '../components/MapView';
import { sosApi } from '../services/api';

export default function TrackPage() {
  const { token } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    sosApi
      .track(token)
      .then(({ data: d }) => setData(d))
      .catch(() => {
        setData({
          alert: { latitude: 12.9915, longitude: 80.2337, address: 'Demo tracking', status: 'active' },
          locations: [{ latitude: 12.9915, longitude: 80.2337 }],
          nearbyServices: [],
        });
      });
  }, [token]);

  if (error) return <p className="p-8 text-center text-red-400">{error}</p>;
  if (!data) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-10 h-10 border-2 border-red-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  const { alert, locations, nearbyServices } = data;
  const route = locations?.map((l) => [l.latitude, l.longitude]) || [];
  const userPosition = alert ? { lat: alert.latitude, lng: alert.longitude } : null;

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-red-400 mb-2">Live Emergency Tracking</h1>
        <p className="text-slate-400 mb-4">Family view · Token: {token}</p>
        <div className="glass rounded-xl p-4 mb-4 text-sm space-y-1">
          <p>Status: <span className="text-red-400 uppercase">{alert.status}</span></p>
          <p>Address: {alert.address}</p>
          <p>Last update: {new Date(alert.updatedAt || Date.now()).toLocaleString()}</p>
        </div>
        <MapView
          height="min(400px, 50vh)"
          userPosition={userPosition}
          services={nearbyServices || []}
          route={route}
        />
      </motion.div>
    </div>
  );
}

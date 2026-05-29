import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('demo@roadsos.ai');
  const [password, setPassword] = useState('demo123');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Start backend & seed DB, or register.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-8 w-full max-w-md">
        <Link to="/" className="text-2xl font-bold gradient-text block mb-6">
          RoadSoS AI
        </Link>
        <h1 className="text-2xl font-bold text-white mb-2">Login to RoadSoS</h1>
        <p className="text-slate-400 text-sm mb-6">
          After login you will see <strong className="text-cyan-400">Home & Guide</strong> with step-by-step instructions.
        </p>
        {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white"
            required
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white"
            required
          />
          <button type="submit" className="w-full py-3 bg-red-600 rounded-xl font-bold text-white hover:bg-red-500">
            Login
          </button>
        </form>
        <p className="text-slate-500 text-sm mt-4 text-center">
          Demo: demo@roadsos.ai / demo123
        </p>
        <p className="text-slate-400 text-sm mt-4 text-center">
          No account? <Link to="/register" className="text-cyan-400">Register</Link>
        </p>
      </motion.div>
    </div>
  );
}

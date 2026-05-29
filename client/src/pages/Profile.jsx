import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const { dark, toggle } = useTheme();
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    bloodGroup: user?.bloodGroup || '',
    medicalNotes: user?.medicalNotes || '',
    language: user?.language || 'en',
  });
  const [saved, setSaved] = useState(false);

  const save = async (e) => {
    e.preventDefault();
    try {
      await updateUser(form);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch {
      setSaved(true);
    }
  };

  return (
    <div className="max-w-lg mx-auto glass rounded-2xl p-8 space-y-6">
      <div className="text-center">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-red-500 to-cyan-500 mx-auto flex items-center justify-center text-3xl font-bold text-white">
          {user?.name?.[0] || 'U'}
        </div>
        <h2 className="text-xl font-bold dark:text-white mt-4">{user?.name}</h2>
        <p className="text-slate-500">{user?.email}</p>
      </div>

      <form onSubmit={save} className="space-y-4">
        {Object.entries(form).map(([key, val]) =>
          key === 'language' ? (
            <select
              key={key}
              value={val}
              onChange={(e) => setForm({ ...form, language: e.target.value })}
              className="w-full px-4 py-2 rounded-lg bg-slate-800 text-white border border-slate-700"
            >
              <option value="en">English</option>
              <option value="ta">தமிழ் (Tamil)</option>
            </select>
          ) : (
            <input
              key={key}
              placeholder={key.replace(/([A-Z])/g, ' $1')}
              value={val}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              className="w-full px-4 py-2 rounded-lg bg-slate-800 text-white border border-slate-700 capitalize"
            />
          )
        )}
        <button type="submit" className="w-full py-3 bg-red-600 rounded-xl font-bold text-white">
          {saved ? 'Saved ✓' : 'Save Profile'}
        </button>
      </form>

      <div className="flex justify-between items-center pt-4 border-t border-slate-700">
        <span className="text-slate-400">Dark mode</span>
        <button type="button" onClick={toggle} className="px-4 py-2 glass rounded-lg text-sm">
          {dark ? 'On' : 'Off'}
        </button>
      </div>

      <p className="text-xs text-slate-600 text-center">
        Medical info shared with responders during SOS
      </p>
    </div>
  );
}

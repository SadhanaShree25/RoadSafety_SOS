import { useEffect, useState } from 'react';
import { Plus, Trash2, Phone, Star, User, Bell, Pencil } from 'lucide-react';
import { contactsApi } from '../services/api';
import { useEmergency } from '../context/EmergencyContext';

export default function Contacts() {
  const { showToast } = useEmergency();
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ name: '', phone: '', relationship: '' });
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const load = () =>
    contactsApi.list().then(({ data }) => setContacts(data.contacts)).catch(() =>
      setContacts([
        { _id: '1', name: 'Priya Sharma', phone: '+91 91234 56789', relationship: 'Spouse', isPrimary: true },
        { _id: '2', name: 'Rajesh Sharma', phone: '+91 99887 76655', relationship: 'Father' },
      ])
    );

  useEffect(() => { load(); }, []);

  useEffect(() => {
    if (contacts.length) {
      localStorage.setItem('roadsos_offline_contacts', JSON.stringify(contacts.map((c) => ({ name: c.name, phone: c.phone }))));
    }
  }, [contacts]);

  const save = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await contactsApi.update(editId, form);
      } else {
        await contactsApi.create(form);
      }
      setForm({ name: '', phone: '', relationship: '' });
      setShowForm(false);
      setEditId(null);
      load();
    } catch {
      if (editId) {
        setContacts((c) => c.map((x) => (x._id === editId ? { ...x, ...form } : x)));
      } else {
        setContacts((c) => [...c, { ...form, _id: Date.now().toString() }]);
      }
      setShowForm(false);
    }
  };

  const testAlert = (c) => {
    showToast(`Test alert sent to ${c.name} (${c.phone}) — demo simulation`);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Emergency Contacts</h1>
          <p className="text-slate-500 text-sm">Alerted instantly when SOS is triggered</p>
        </div>
        <button type="button" onClick={() => { setShowForm(true); setEditId(null); setForm({ name: '', phone: '', relationship: '' }); }} className="flex items-center gap-2 px-5 py-3 bg-red-600 rounded-xl font-bold">
          <Plus size={20} /> Add
        </button>
      </div>

      {showForm && (
        <form onSubmit={save} className="glass rounded-2xl p-6 border border-cyan-500/30 mb-6 space-y-3">
          <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white" required />
          <input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white" required />
          <input placeholder="Relationship" value={form.relationship} onChange={(e) => setForm({ ...form, relationship: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white" required />
          <button type="submit" className="w-full py-3 bg-cyan-600 rounded-xl font-bold">{editId ? 'Update' : 'Save'} Contact</button>
        </form>
      )}

      <div className="space-y-4">
        {contacts.map((c) => (
          <div key={c._id} className="glass rounded-2xl p-5 border border-white/10 flex flex-col sm:flex-row gap-4">
            <div className="w-14 h-14 rounded-full bg-red-600/20 flex items-center justify-center shrink-0">
              <User className="text-red-400" size={28} />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-white text-lg">{c.name}</h3>
                {c.isPrimary && <Star size={14} className="text-amber-400 fill-amber-400" />}
              </div>
              <p className="text-cyan-400 text-sm">{c.relationship}</p>
              <a href={`tel:${c.phone}`} className="text-slate-300 flex items-center gap-2 mt-1 text-sm">
                <Phone size={14} className="text-green-400" /> {c.phone}
              </a>
            </div>
            <div className="flex sm:flex-col gap-2">
              <button type="button" onClick={() => testAlert(c)} className="flex items-center gap-2 px-4 py-2 bg-amber-600/20 text-amber-300 rounded-lg text-xs font-semibold border border-amber-500/30">
                <Bell size={14} /> Test Alert
              </button>
              <button type="button" onClick={() => { setEditId(c._id); setForm({ name: c.name, phone: c.phone, relationship: c.relationship }); setShowForm(true); }} className="p-2 text-slate-500 hover:text-cyan-400">
                <Pencil size={18} />
              </button>
              <button type="button" onClick={() => contactsApi.remove(c._id).then(load).catch(() => setContacts((x) => x.filter((i) => i._id !== c._id)))} className="p-2 text-slate-500 hover:text-red-400">
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

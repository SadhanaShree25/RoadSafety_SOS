import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Bot, User, Mic } from 'lucide-react';
import { assistantApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useEmergency } from '../context/EmergencyContext';
import VoiceSOSControl from '../components/VoiceSOSControl';
import { ASSISTANT_RESPONSES } from '../data/mockData';

const PROMPTS = [
  'How to stop bleeding?',
  'What to do in accident?',
  'Nearest hospital',
  'Help unconscious person',
  'Burn injury first aid',
];

function localReply(text) {
  const t = text.toLowerCase();
  if (t.includes('bleed')) return ASSISTANT_RESPONSES.bleeding;
  if (t.includes('accident') || t.includes('crash')) return ASSISTANT_RESPONSES.accident;
  if (t.includes('hospital') || t.includes('ambulance')) return ASSISTANT_RESPONSES.hospital;
  if (t.includes('unconscious')) return ASSISTANT_RESPONSES.unconscious;
  if (t.includes('burn')) return ASSISTANT_RESPONSES.burn;
  if (t.includes('helmet')) return ASSISTANT_RESPONSES.helmet;
  return ASSISTANT_RESPONSES.default;
}

export default function Assistant() {
  const { user } = useAuth();
  const { showToast } = useEmergency();
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hi! I am RoadSoS AI. Ask me about first aid, accidents, or nearest hospitals in Mumbai, Pune, or Chennai.' },
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = async (text = input) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: 'user', text }]);
    setInput('');
    try {
      const { data } = await assistantApi.chat(text, user?.language || 'en');
      setMessages((m) => [...m, { role: 'bot', text: data.reply }]);
    } catch {
      setMessages((m) => [...m, { role: 'bot', text: localReply(text) }]);
    }
  };

  return (
    <div className="max-w-2xl mx-auto flex flex-col h-[calc(100vh-10rem)]">
      <div className="flex items-center gap-3 mb-4 glass rounded-2xl p-4 border border-white/10">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-600 to-cyan-600 flex items-center justify-center">
          <Bot className="text-white" size={24} />
        </div>
        <div>
          <h1 className="font-bold text-white">RoadSoS AI</h1>
          <p className="text-slate-500 text-xs">Emergency safety assistant</p>
        </div>
        <button type="button" onClick={() => showToast('Voice SOS — use button below')} className="ml-auto p-2 glass rounded-lg text-purple-400" title="Voice">
          <Mic size={20} />
        </button>
      </div>

      <VoiceSOSControl />

      <div className="flex flex-wrap gap-2 my-3">
        {PROMPTS.map((p) => (
          <button key={p} type="button" onClick={() => send(p)} className="text-xs px-3 py-1.5 glass rounded-full text-slate-400 hover:text-white border border-white/10">
            {p}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 mb-4 glass rounded-2xl p-4 border border-white/10">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'bot' ? 'bg-cyan-600/30' : 'bg-red-600/30'}`}>
              {msg.role === 'bot' ? <Bot size={16} /> : <User size={16} />}
            </div>
            <div className={`max-w-[85%] px-4 py-2 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-red-600/30 text-white' : 'glass text-slate-200'}`}>
              {msg.text}
            </div>
          </motion.div>
        ))}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask RoadSoS AI..."
          className="flex-1 px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white"
        />
        <button type="submit" className="p-3 bg-red-600 rounded-xl text-white">
          <Send size={20} />
        </button>
      </form>
    </div>
  );
}

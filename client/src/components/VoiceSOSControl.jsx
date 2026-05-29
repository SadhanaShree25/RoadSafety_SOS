import { useState } from 'react';
import { Mic, MicOff } from 'lucide-react';
import { useEmergency } from '../context/EmergencyContext';
import { useAuth } from '../context/AuthContext';
import { useVoiceSOS } from '../hooks/useVoiceSOS';

export default function VoiceSOSControl() {
  const { triggerSOS } = useEmergency();
  const { user } = useAuth();
  const [listening, setListening] = useState(false);
  const [lastHeard, setLastHeard] = useState('');

  const { startListening, stopListening, supported } = useVoiceSOS({
    enabled: false,
    language: user?.language || 'en',
    onTrigger: () => {
      setLastHeard('Emergency word detected — sending SOS...');
      triggerSOS('voice');
      setListening(false);
      stopListening();
    },
  });

  const toggle = () => {
    if (!supported) return;
    if (listening) {
      stopListening();
      setListening(false);
    } else {
      const ok = startListening();
      if (ok) {
        setListening(true);
        setLastHeard('Listening... Say: Help, Emergency, or SOS');
      }
    }
  };

  if (!supported) {
    return (
      <p className="text-amber-400 text-sm">
        Voice not supported in this browser. Use Chrome, or tap &quot;Try SOS Now&quot; instead.
      </p>
    );
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={toggle}
        className={`flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-white ${
          listening ? 'bg-purple-700 ring-2 ring-purple-400 animate-pulse' : 'bg-purple-600'
        }`}
      >
        {listening ? <MicOff size={18} /> : <Mic size={18} />}
        {listening ? 'Stop listening' : 'Start voice SOS'}
      </button>
      {lastHeard && <p className="text-slate-300 text-xs">{lastHeard}</p>}
      <p className="text-slate-500 text-xs">Say: Help · Emergency · SOS · or Tamil: உதவி · அவசரம்</p>
    </div>
  );
}

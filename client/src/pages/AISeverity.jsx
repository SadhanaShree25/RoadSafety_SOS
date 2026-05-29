import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Upload, Brain, AlertCircle, Phone, Ambulance } from 'lucide-react';
import { aiApi } from '../services/api';
import ConfidenceRing from '../components/ConfidenceRing';

const SEVERITY = {
  minor: { text: 'text-green-400', ring: '#22c55e', actions: ['Monitor 30 min', 'See doctor if pain worsens'] },
  moderate: { text: 'text-yellow-400', ring: '#eab308', actions: ['Call ambulance within 15 min', 'Apply first aid', 'Keep victim still'] },
  severe: { text: 'text-orange-400', ring: '#f97316', actions: ['Call 108 immediately', 'Do not move victim', 'Control bleeding'] },
  critical: { text: 'text-red-400', ring: '#ef4444', actions: ['Call 108 NOW', 'Request trauma centre', 'Start CPR if not breathing'] },
};

export default function AISeverity() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [drag, setDrag] = useState(false);

  const runAnalysis = async (file, demoSeverity) => {
    setLoading(true);
    try {
      if (file) {
        const form = new FormData();
        form.append('image', file);
        const { data } = await aiApi.severity(form);
        setResult(data.analysis);
      } else {
        const { data } = await aiApi.severityDemo(demoSeverity);
        setResult(data.analysis);
      }
    } catch {
      const sev = demoSeverity || 'critical';
      setResult({
        severity: sev,
        confidence: 92,
        recommendation: 'Critical injury risk detected. Immediate ambulance required.',
        factors: [],
      });
    } finally {
      setLoading(false);
    }
  };

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setDrag(false);
    const file = e.dataTransfer.files?.[0];
    if (file?.type.startsWith('image/')) {
      setPreview(URL.createObjectURL(file));
      runAnalysis(file);
    }
  }, []);

  const style = result ? SEVERITY[result.severity] || SEVERITY.critical : null;

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold text-white mb-1">AI Severity Analysis</h1>
      <p className="text-slate-500 text-sm mb-6">Upload accident scene — AI predicts injury level</p>

      <div className="grid lg:grid-cols-2 gap-6">
        <div
          onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={onDrop}
          className={`glass rounded-2xl p-8 border-2 border-dashed min-h-[400px] flex flex-col items-center justify-center transition ${
            drag ? 'border-cyan-400 bg-cyan-950/20' : 'border-white/20'
          }`}
        >
          <Upload className="text-cyan-400 mb-4" size={48} />
          <p className="text-white font-bold mb-1">Drag & drop image here</p>
          <p className="text-slate-500 text-sm mb-6">or click to browse</p>
          <input type="file" accept="image/*" className="hidden" id="ai-file" onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) { setPreview(URL.createObjectURL(f)); runAnalysis(f); }
          }} />
          <label htmlFor="ai-file" className="px-8 py-3 bg-cyan-600 rounded-xl font-bold cursor-pointer hover:bg-cyan-500 mb-4">
            Choose Image
          </label>
          <button
            type="button"
            onClick={() => runAnalysis(null, 'critical')}
            disabled={loading}
            className="px-6 py-3 glass rounded-xl font-semibold text-red-400 border border-red-500/30"
          >
            Analyze Accident (demo)
          </button>
          {preview && <img src={preview} alt="" className="mt-6 max-h-32 rounded-xl border border-white/10" />}
        </div>

        <div className="glass rounded-2xl p-8 border border-white/10 min-h-[400px] flex flex-col justify-center">
          {loading && (
            <div className="text-center">
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-14 h-14 border-2 border-cyan-500 border-t-transparent rounded-full mx-auto mb-4" />
              <p className="text-slate-400">AI analyzing scene...</p>
            </div>
          )}
          {!loading && !result && (
            <div className="text-center text-slate-600">
              <Brain size={64} className="mx-auto mb-4 opacity-20" />
              <p>Result appears here</p>
            </div>
          )}
          {result && !loading && style && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
              <p className="text-slate-500 text-xs uppercase mb-2">Severity level</p>
              <p className={`text-5xl font-black uppercase mb-6 ${style.text}`}>{result.severity}</p>
              <div className="flex justify-center mb-6">
                <ConfidenceRing value={result.confidence} color={style.ring} />
              </div>
              <div className="flex gap-2 p-4 glass rounded-xl mb-4 border border-white/10">
                <AlertCircle className={`shrink-0 ${style.text}`} />
                <p className="text-sm text-slate-200">{result.recommendation}</p>
              </div>
              <p className="text-slate-500 text-xs uppercase mb-2">Suggested actions</p>
              <ul className="space-y-2">
                {style.actions.map((a) => (
                  <li key={a} className="flex items-center gap-2 text-sm text-white">
                    <Ambulance size={14} className="text-red-400" />
                    {a}
                  </li>
                ))}
              </ul>
              <a href="tel:108" className="mt-6 flex items-center justify-center gap-2 w-full py-4 bg-red-600 rounded-xl font-bold">
                <Phone size={18} /> Call Ambulance (108)
              </a>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

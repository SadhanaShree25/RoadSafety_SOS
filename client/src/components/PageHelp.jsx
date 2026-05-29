export default function PageHelp({ title, steps }) {
  return (
    <div className="mb-6 p-4 rounded-xl bg-cyan-950/30 border border-cyan-500/30">
      <p className="text-cyan-400 font-semibold text-sm mb-2">📋 {title}</p>
      <ol className="list-decimal list-inside space-y-1 text-slate-300 text-sm">
        {steps.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ol>
    </div>
  );
}

export default function SummaryCard({ title, value, icon, color = 'text-emerald-400' }) {
  return (
    <div className="bg-navy-800 rounded-xl p-5 border border-slate-700">
      <div className="flex justify-between items-start mb-3">
        <p className="text-slate-400 text-sm">{title}</p>
        <span className="text-2xl">{icon}</span>
      </div>
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
    </div>
  );
}
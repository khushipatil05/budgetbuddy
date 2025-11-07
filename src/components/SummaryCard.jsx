export default function SummaryCard({ title, value, badge }) {
  return (
    <div className="card p-4 shadow-glass hover:shadow-glow transition-shadow">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-ink-muted">{title}</span>
        <span className="text-xs px-2 py-1 rounded-lg bg-white/5 border border-white/10">{badge}</span>
      </div>
      <div className="text-2xl font-semibold tracking-tight">{value}</div>
      <div className="hr mt-4" />
      <div className="mt-3 text-xs text-ink-muted">Updated just now</div>
    </div>
  );
}

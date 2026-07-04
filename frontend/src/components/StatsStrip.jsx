export default function StatsStrip({ tasks }) {
  const total = tasks.length;
  const done = tasks.filter((t) => t.is_completed).length;
  const open = total - done;

  return (
    <div className="stats-strip">
      <div className="stat">
        <span className="stat-value">{String(total).padStart(2, "0")}</span>
        <span className="stat-label">Total tasks</span>
      </div>
      <div className="stat-divider" />
      <div className="stat">
        <span className="stat-value stat-open">{String(open).padStart(2, "0")}</span>
        <span className="stat-label">Open</span>
      </div>
      <div className="stat-divider" />
      <div className="stat">
        <span className="stat-value stat-done">{String(done).padStart(2, "0")}</span>
        <span className="stat-label">Completed</span>
      </div>
    </div>
  );
}

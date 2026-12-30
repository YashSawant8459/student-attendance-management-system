function StatsCard({ label, value, hint, icon, tone = 'indigo', compact = false }) {
  return (
    <div className="stat-card">
      <div className="stat-content">
        <span className="stat-label">{label}</span>
        <span className={`stat-value ${compact ? 'compact' : ''}`} title={String(value)}>
          {value}
        </span>
        {hint && <span className="stat-hint">{hint}</span>}
      </div>
      <div className={`stat-icon ${tone}`}>{icon}</div>
    </div>
  );
}

export default StatsCard;

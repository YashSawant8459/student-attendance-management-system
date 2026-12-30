import { CalendarIcon } from './Icons';

function YearChart({ stats, isLoading, onSelectYear }) {
  const maxCount = stats.length > 0 ? Math.max(...stats.map((y) => y.count)) : 1;

  return (
    <section className="card">
      <div className="card-header">
        <div className="card-title-group">
          <h2 className="card-title">Students by Academic Year</h2>
          <p className="card-subtitle">
            {stats.length > 0
              ? 'Click any bar to view students in that year'
              : 'Year-wise student distribution'}
          </p>
        </div>
      </div>

      <div className="card-body">
        {isLoading ? (
          <div className="year-chart">
            {[45, 75, 60, 90].map((height, idx) => (
              <div key={idx} className="year-col" style={{ pointerEvents: 'none' }}>
                <div className="skeleton" style={{ width: 24, height: 12 }} />
                <div className="year-bar-track">
                  <div className="skeleton" style={{ width: '100%', height: `${height}%` }} />
                </div>
                <div className="skeleton" style={{ width: 42, height: 11 }} />
              </div>
            ))}
          </div>
        ) : stats.length === 0 ? (
          <div className="state-container compact">
            <div className="state-icon">
              <CalendarIcon size={22} />
            </div>
            <p className="state-title">No year data yet</p>
            <p className="state-desc">Add students to visualize year-wise distribution.</p>
          </div>
        ) : (
          <div className="year-chart">
            {stats.map((item) => {
              const barHeight = Math.max(8, Math.round((item.count / maxCount) * 100));
              return (
                <button
                  key={item.year}
                  type="button"
                  className="year-col"
                  onClick={() => onSelectYear(String(item.year))}
                  title={`${item.fullLabel}: ${item.count} ${item.count === 1 ? 'student' : 'students'}`}
                >
                  <span className="year-count">{item.count}</span>
                  <div className="year-bar-track">
                    <div
                      className="year-bar-fill"
                      style={{ height: `${barHeight}%` }}
                    />
                  </div>
                  <span className="year-label">{item.label}</span>
                  <span className="year-pct">{item.percentage}%</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default YearChart;

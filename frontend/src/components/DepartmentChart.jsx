import { BuildingIcon } from './Icons';

function DepartmentChart({ stats, isLoading, onSelectDepartment }) {
  const maxCount = stats.length > 0 ? Math.max(...stats.map((d) => d.count)) : 1;

  return (
    <section className="card">
      <div className="card-header">
        <div className="card-title-group">
          <h2 className="card-title">Students by Department</h2>
          <p className="card-subtitle">
            {stats.length > 0
              ? 'Click a department to filter the student directory'
              : 'Department enrollment breakdown'}
          </p>
        </div>
      </div>

      <div className="card-body">
        {isLoading ? (
          <div className="dept-list">
            {[1, 2, 3, 4].map((row) => (
              <div key={row} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div className="skeleton skeleton-line" style={{ width: '42%' }} />
                  <div className="skeleton skeleton-line" style={{ width: '18%' }} />
                </div>
                <div className="skeleton" style={{ height: 9, width: '100%' }} />
              </div>
            ))}
          </div>
        ) : stats.length === 0 ? (
          <div className="state-container compact">
            <div className="state-icon">
              <BuildingIcon size={22} />
            </div>
            <p className="state-title">No department data yet</p>
            <p className="state-desc">Add students to see enrollment statistics by department.</p>
          </div>
        ) : (
          <div className="dept-list">
            {stats.map((dept) => {
              const barWidth = Math.max(6, Math.round((dept.count / maxCount) * 100));
              return (
                <button
                  key={dept.name}
                  type="button"
                  className="dept-row"
                  onClick={() => onSelectDepartment(dept.name)}
                  title={`View ${dept.name} students`}
                >
                  <div className="dept-row-top">
                    <span className="dept-name-wrap">
                      <span
                        className="dept-dot"
                        style={{ backgroundColor: dept.style.bar }}
                      />
                      <span className="dept-name">{dept.name}</span>
                    </span>
                    <span className="dept-meta">
                      <strong>{dept.count}</strong>{' '}
                      {dept.count === 1 ? 'student' : 'students'} ({dept.percentage}%)
                    </span>
                  </div>
                  <div className="dept-bar-track">
                    <div
                      className="dept-bar-fill"
                      style={{
                        width: `${barWidth}%`,
                        backgroundColor: dept.style.bar,
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default DepartmentChart;

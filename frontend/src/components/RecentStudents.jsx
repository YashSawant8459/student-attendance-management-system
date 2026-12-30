import {
  formatYearLabel,
  getAvatarGradient,
  getDepartmentStyle,
  getInitials,
} from '../utils/studentUtils';
import { ArrowRightIcon, EditIcon, PlusIcon, UsersIcon } from './Icons';

function RecentStudents({ students, isLoading, onViewAll, onEdit, onAdd, role }) {
  return (
    <section className="card">
      <div className="card-header">
        <div className="card-title-group">
          <h2 className="card-title">Recent Student Records</h2>
          <p className="card-subtitle">Latest entries added to the database</p>
        </div>

        {students.length > 0 && (
          <button type="button" className="btn btn-ghost" onClick={onViewAll}>
            <span>View all</span>
            <ArrowRightIcon size={15} />
          </button>
        )}
      </div>

      {isLoading ? (
        <div className="table-scroll">
          <table className="data-table">
            <tbody>
              {[1, 2, 3, 4].map((n) => (
                <tr key={n}>
                  <td>
                    <div className="student-cell">
                      <div className="skeleton skeleton-circle" />
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
                        <div className="skeleton skeleton-line" style={{ width: '50%' }} />
                        <div className="skeleton skeleton-line" style={{ width: '72%', height: 10 }} />
                      </div>
                    </div>
                  </td>
                  <td><div className="skeleton skeleton-line" style={{ width: 90 }} /></td>
                  <td><div className="skeleton skeleton-line" style={{ width: 110, height: 22 }} /></td>
                  <td><div className="skeleton skeleton-line" style={{ width: 70, height: 22 }} /></td>
                  <td><div className="skeleton skeleton-line" style={{ width: 32, height: 32, marginLeft: 'auto' }} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : students.length === 0 ? (
        <div className="state-container compact">
          <div className="state-icon">
            <UsersIcon size={22} />
          </div>
          <p className="state-title">No students enrolled yet</p>
          <p className="state-desc">Add your first student record to populate the dashboard.</p>
          <button type="button" className="btn btn-primary state-action" onClick={onAdd}>
            <PlusIcon size={16} />
            <span>Add First Student</span>
          </button>
        </div>
      ) : (
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Roll Number</th>
                <th>Department</th>
                <th>Year</th>
                {role === 'ADMIN' && <th className="th-actions">Action</th>}
              </tr>
            </thead>
            <tbody>
              {students.map((student) => {
                const deptStyle = getDepartmentStyle(student.department);
                return (
                  <tr key={student.id}>
                    <td>
                      <div className="student-cell">
                        <div
                          className="avatar"
                          style={{ background: getAvatarGradient(student.name) }}
                        >
                          {getInitials(student.name)}
                        </div>
                        <div className="student-info">
                          <span className="student-name">{student.name}</span>
                          <span className="student-email">{student.email}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="roll-badge">{student.rollNumber}</span>
                    </td>
                    <td>
                      <span
                        className="dept-pill"
                        style={{
                          backgroundColor: deptStyle.bg,
                          color: deptStyle.text,
                        }}
                      >
                        <span
                          className="dept-dot"
                          style={{ backgroundColor: deptStyle.bar, width: 6, height: 6 }}
                        />
                        {student.department}
                      </span>
                    </td>
                    <td>
                      <span className="year-pill">{formatYearLabel(student.year)}</span>
                    </td>
                    {role === 'ADMIN' && (
                    <td>
                      <div className="actions-cell">
                        <button
                          type="button"
                          className="icon-btn edit"
                          onClick={() => onEdit(student)}
                          title={`Edit ${student.name}`}
                          aria-label={`Edit ${student.name}`}
                        >
                          <EditIcon size={15} />
                        </button>
                      </div>
                    </td>
                  )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default RecentStudents;

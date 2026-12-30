
import {
  CloseIcon,
  GraduationCapIcon,
  LayoutDashboardIcon,
  UserPlusIcon,
  UsersIcon,
} from './Icons';

function Sidebar({
  activeView,
  onNavigate,
  onOpenAddModal,
  studentCount,
  connectionStatus,
  isOpen,
  onClose,
}) {
  const statusLabel =
    connectionStatus === 'connected'
      ? 'Backend Connected'
      : connectionStatus === 'offline'
        ? 'Backend Offline'
        : 'Connecting...';

  const navigate = (view) => {
    onNavigate(view);
    onClose();
  };

  return (
    <>
      {isOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`sidebar ${isOpen ? 'open' : ''}`}
        aria-label="Main navigation"
      >
        <div className="sidebar-brand">
          <button
            type="button"
            className="brand-link"
            onClick={() => navigate('dashboard')}
          >
            <div className="brand-logo">
              <GraduationCapIcon size={21} />
            </div>
            <div className="brand-text">
              <span className="brand-name">StudentMS</span>
              <span className="brand-subtitle">Academic Portal</span>
            </div>
          </button>

          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <span className="sidebar-section-label">Menu</span>

          <button
            type="button"
            className={`nav-item ${activeView === 'dashboard' ? 'active' : ''}`}
            onClick={() => navigate('dashboard')}
          >
            <span className="nav-icon">
              <LayoutDashboardIcon size={18} />
            </span>
            <span className="nav-item-label">Dashboard</span>
          </button>

          <button
            type="button"
            className={`nav-item ${activeView === 'students' ? 'active' : ''}`}
            onClick={() => navigate('students')}
          >
            <span className="nav-icon">
              <UsersIcon size={18} />
            </span>
            <span className="nav-item-label">Students</span>
            <span className="nav-badge">{studentCount}</span>
          </button>

          <button
            type="button"
            className="nav-item"
            onClick={() => {
              onOpenAddModal();
              onClose();
            }}
          >
            <span className="nav-icon">
              <UserPlusIcon size={18} />
            </span>
            <span className="nav-item-label">Add Student</span>
          </button>

          <span className="sidebar-section-label">Attendance Management</span>

          <button
            type="button"
            className={`nav-item ${activeView === 'subjects' ? 'active' : ''}`}
            onClick={() => navigate('subjects')}
          >
            <span className="nav-icon">📚</span>
            <span className="nav-item-label">Subjects</span>
          </button>

          <button
            type="button"
            className={`nav-item ${activeView === 'lectures' ? 'active' : ''}`}
            onClick={() => navigate('lectures')}
          >
            <span className="nav-icon">🗓️</span>
            <span className="nav-item-label">Lectures</span>
          </button>

          <button
            type="button"
            className={`nav-item ${activeView === 'attendance' ? 'active' : ''}`}
            onClick={() => navigate('attendance')}
          >
            <span className="nav-icon">📝</span>
            <span className="nav-item-label">Attendance</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="api-status-card">
            <div className="api-status-header">
              <span className={`status-dot ${connectionStatus}`} />
              <span>{statusLabel}</span>
            </div>
            <span className="api-status-url">
              localhost:8080/api/students
            </span>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;

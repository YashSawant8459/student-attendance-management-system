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
  role,
  onLogout,
}) {
  const statusLabel =
    connectionStatus === 'connected'
      ? 'Backend Connected'
      : connectionStatus === 'offline'
        ? 'Backend Offline'
        : 'Connecting...';

  const isAdmin = role === 'ADMIN';
  const isTeacher = role === 'TEACHER';
  const isStudent = role === 'STUDENT';

  const navigate = (view) => {
    onNavigate(view);
    onClose();
  };

  const navItem = (view, label, icon) => (
    <button
      type="button"
      className={`nav-item ${activeView === view ? 'active' : ''}`}
      onClick={() => navigate(view)}
    >
      <span className="nav-icon">{icon}</span>
      <span className="nav-item-label">{label}</span>
    </button>
  );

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
            onClick={() => navigate(isStudent ? 'attendance' : 'dashboard')}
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

          {(isAdmin || isTeacher) && (
            <>
              {navItem('dashboard', 'Dashboard', <LayoutDashboardIcon size={18} />)}
              {navItem('students', 'Students', <UsersIcon size={18} />)}

              {isAdmin && (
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
              )}
              {isAdmin && navItem('userManagement', 'Account Management', '👤')}
              {isAdmin && navItem('registrationRequests', 'Registration Requests', '📩')}
            </>
          )}

          <span className="sidebar-section-label">
            {isStudent ? 'My Academic Portal' : 'Attendance Management'}
          </span>

          {!isStudent && navItem('subjects', 'Subjects', '📚')}
          {!isStudent && navItem('lectures', 'Lectures', '🗓️')}

          {navItem(
            'attendance',
            isStudent ? 'My Attendance' : 'Attendance',
            '📝'
          )}
        </nav>

        <div className="sidebar-footer">
          <div className="api-status-card">
            <div className="api-status-header">
              <span className={`status-dot ${connectionStatus}`} />
              <span>{statusLabel}</span>
            </div>
            <span className="api-status-url">
              localhost:8080/api
            </span>
          </div>

          <button
            type="button"
            className="nav-item"
            onClick={onLogout}
          >
            <span className="nav-icon">↪</span>
            <span className="nav-item-label">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
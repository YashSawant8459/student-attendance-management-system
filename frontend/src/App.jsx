
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import './App.css';

import LoginPage from './components/LoginPage';
import { loginUser } from './api/authApi';
import { createUser } from './api/userApi';
import { getSubjects } from './api/subjectApi';
import { getLectures } from './api/lectureApi';
import UserManagementPage from './components/UserManagementPage';
import {
  createStudent,
  deleteStudentById,
  getApiErrorMessage,
  getStudents,
  updateStudent,
} from './api/studentApi';

import ConfirmDialog from './components/ConfirmDialog';
import DepartmentChart from './components/DepartmentChart';
import {
  AlertCircleIcon,
  AwardIcon,
  BuildingIcon,
  CalendarIcon,
  UsersIcon,
  GraduationCapIcon,
} from './components/Icons';

import RecentStudents from './components/RecentStudents';
import Sidebar from './components/Sidebar';
import StatsCard from './components/StatsCard';
import StudentFormModal from './components/StudentFormModal';
import StudentTable from './components/StudentTable';
import Toast from './components/Toast';
import Topbar from './components/Topbar';
import YearChart from './components/YearChart';
import RegistrationRequestsPage from './components/RegistrationRequestsPage';
import SubjectsPage from './components/Subjects/SubjectsPage';
import LecturesPage from './components/lectures/LecturesPage';
import AttendancePage from './components/attendance/AttendancePage';
import MyAttendancePage from './components/attendance/MyAttendancePage';

import {
  getDepartmentStats,
  getRecentStudents,
  getUniqueDepartments,
  getYearStats,
} from './utils/studentUtils';

function App() {
  const [authToken, setAuthToken] = useState(
    () => sessionStorage.getItem('authToken')
  );

  const [user, setUser] = useState(() => {
    const savedUser = sessionStorage.getItem('authUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [students, setStudents] = useState([]);

  const [activeView, setActiveView] = useState(() =>
    user?.role === 'STUDENT' ? 'attendance' : 'dashboard'
  );

  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [connectionStatus, setConnectionStatus] = useState('loading');

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('ALL');
  const [yearFilter, setYearFilter] = useState('ALL');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [formSessionKey, setFormSessionKey] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [studentToDelete, setStudentToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [toasts, setToasts] = useState([]);
  const toastTimersRef = useRef(new Map());

  const [subjectCount, setSubjectCount] = useState(0);
  const [lectureCount, setLectureCount] = useState(0);
  const [dashboardStatsLoading, setDashboardStatsLoading] = useState(true);

  const handleLogin = async (username, password) => {
    setIsLoggingIn(true);
    setLoginError('');

    try {
      const data = await loginUser(username, password);

      sessionStorage.setItem('authToken', data.token);
      sessionStorage.setItem(
        'authUser',
        JSON.stringify({
          username: data.username,
          role: data.role,
        })
      );

      setAuthToken(data.token);
      setUser({
        username: data.username,
        role: data.role,
      });
    } catch (error) {
      setLoginError(
        error.response?.data?.message ||
          error.response?.data?.error ||
          'Invalid username or password. Please try again.'
      );
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('authToken');
    sessionStorage.removeItem('authUser');

    setAuthToken(null);
    setUser(null);
    setStudents([]);
    setSubjectCount(0);
    setLectureCount(0);
    setActiveView('dashboard');
    setLoadError('');
    setLoginError('');
  };

  const dismissToast = useCallback((id) => {
    const timer = toastTimersRef.current.get(id);

    if (timer) {
      window.clearTimeout(timer);
      toastTimersRef.current.delete(id);
    }

    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

      setToasts((prev) => [...prev.slice(-3), { id, message, type }]);

      const timer = window.setTimeout(() => {
        dismissToast(id);
      }, 4200);

      toastTimersRef.current.set(id, timer);
    },
    [dismissToast]
  );

  useEffect(() => {
    const timers = toastTimersRef.current;

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    const loadInitialStudents = async () => {
      if (!authToken || !user) {
        setStudents([]);
        setIsLoading(false);
        return;
      }

      if (user.role === 'STUDENT') {
        setStudents([]);
        setConnectionStatus('connected');
        setIsLoading(false);
        return;
      }

      setIsLoading(true);

      try {
        const data = await getStudents();

        if (!cancelled) {
          setStudents(data);
          setLoadError('');
          setConnectionStatus('connected');
        }
      } catch (error) {
        console.error('Failed to load students:', error);

        if (!cancelled) {
          setLoadError(
            getApiErrorMessage(
              error,
              'Could not load student records from the server.'
            )
          );
          setConnectionStatus('offline');
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    loadInitialStudents();

    return () => {
      cancelled = true;
    };
  }, [authToken, user]);

  const refreshStudents = useCallback(
    async ({ silent = false } = {}) => {
      setIsRefreshing(true);

      try {
        const data = await getStudents();

        setStudents(data);
        setLoadError('');
        setConnectionStatus('connected');

        if (!silent) {
          showToast('Student records refreshed.', 'success');
        }
      } catch (error) {
        console.error('Failed to refresh students:', error);

        const message = getApiErrorMessage(
          error,
          'Could not refresh student records.'
        );

        setLoadError(message);
        setConnectionStatus('offline');

        if (!silent) {
          showToast(message, 'error');
        }
      } finally {
        setIsRefreshing(false);
      }
    },
    [showToast]
  );

  const refreshDashboardStats = useCallback(async () => {
    if (!user || !['ADMIN', 'TEACHER'].includes(user.role)) {
      return;
    }

    setDashboardStatsLoading(true);

    try {
      const [subjects, lectures] = await Promise.all([
        getSubjects(),
        getLectures(),
      ]);

      setSubjectCount(subjects.length);
      setLectureCount(lectures.length);
    } catch (error) {
      console.error('Failed to load dashboard statistics:', error);
    } finally {
      setDashboardStatsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user && ['ADMIN', 'TEACHER'].includes(user.role)) {
      refreshDashboardStats();
    } else {
      setDashboardStatsLoading(false);
    }
  }, [user, refreshDashboardStats]);

  const handleRefresh = async () => {
    if (user?.role === 'STUDENT') return;

    await Promise.all([
      refreshStudents(),
      refreshDashboardStats(),
    ]);
  };

  const departmentStats = useMemo(
    () => getDepartmentStats(students),
    [students]
  );

  const yearStats = useMemo(
    () => getYearStats(students),
    [students]
  );

  const recentStudents = useMemo(
    () => getRecentStudents(students, 5),
    [students]
  );

  const existingDepartments = useMemo(
    () => getUniqueDepartments(students),
    [students]
  );

  const largestDepartment = departmentStats[0] || null;

  const handleTopbarSearchChange = (value) => {
    setSearchQuery(value);

    if (value.trim() && activeView !== 'students') {
      setActiveView('students');
    }
  };

  const handleSelectDepartment = (departmentName) => {
    setDepartmentFilter(departmentName);
    setYearFilter('ALL');
    setSearchQuery('');
    setActiveView('students');
  };

  const handleSelectYear = (yearValue) => {
    setYearFilter(yearValue);
    setDepartmentFilter('ALL');
    setSearchQuery('');
    setActiveView('students');
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setDepartmentFilter('ALL');
    setYearFilter('ALL');
  };

  const openAddModal = () => {
    setEditingStudent(null);
    setFormSessionKey((prev) => prev + 1);
    setIsFormOpen(true);
  };

  const openEditModal = (student) => {
    setEditingStudent(student);
    setFormSessionKey((prev) => prev + 1);
    setIsFormOpen(true);
  };

  const closeFormModal = () => {
    if (isSubmitting) return;

    setIsFormOpen(false);
    setEditingStudent(null);
  };

  const handleFormSubmit = async (studentData) => {
    setIsSubmitting(true);

    try {
      if (editingStudent) {
        await updateStudent(editingStudent.id, studentData);
        showToast(`${studentData.name} was updated successfully.`, 'success');
      } else {
        await createStudent(studentData);
        showToast(`${studentData.name} was added successfully.`, 'success');
      }

      setIsFormOpen(false);
      setEditingStudent(null);

      await refreshStudents({ silent: true });
    } catch (error) {
      console.error('Failed to save student:', error);

      showToast(
        getApiErrorMessage(
          error,
          'Operation failed. Please check the student details and try again.'
        ),
        'error'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!studentToDelete) return;

    setIsDeleting(true);

    try {
      await deleteStudentById(studentToDelete.id);

      showToast(`${studentToDelete.name} was deleted successfully.`, 'success');
      setStudentToDelete(null);

      await refreshStudents({ silent: true });
    } catch (error) {
      console.error('Failed to delete student:', error);

      showToast(
        getApiErrorMessage(error, 'Could not delete student record.'),
        'error'
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const pageMeta = {
    dashboard: {
      title: 'Dashboard Overview',
      subtitle: 'Real-time enrollment summary and academic analytics',
    },
    students: {
      title: 'Student Directory',
      subtitle: 'Search, filter, edit, and manage all student records',
    },
    subjects: {
      title: 'Subject Management',
      subtitle: 'Manage subjects by department, year and semester',
    },
    lectures: {
      title: 'Lecture Management',
      subtitle: 'Schedule and manage subject-wise lectures',
    },
    userManagement: {
      title: 'Account Management',
      subtitle: 'Create login accounts for students and teachers',
    },
    registrationRequests: {
      title: 'Registration Requests',
      subtitle: 'Review and approve student and teacher registrations',
    },
    attendance: {
      title: 'Attendance Management',
      subtitle: 'Mark and manage student attendance',
    },
  };

  const currentPage = pageMeta[activeView] || pageMeta.dashboard;

  if (!authToken || !user) {
    return (
      <LoginPage
        onLogin={handleLogin}
        isLoading={isLoggingIn}
        error={loginError}
      />
    );
  }

  return (
    <div className="app-shell">
      <Sidebar
        activeView={activeView}
        onNavigate={setActiveView}
        onOpenAddModal={openAddModal}
        studentCount={students.length}
        connectionStatus={connectionStatus}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        role={user.role}
        onLogout={handleLogout}
      />

      <div className="main-area">
        <Topbar
          title={currentPage.title}
          role={user.role}
          subtitle={currentPage.subtitle}
          searchQuery={searchQuery}
          onSearchChange={handleTopbarSearchChange}
          onAddClick={openAddModal}
          onRefresh={handleRefresh}
          isRefreshing={isRefreshing || isLoading || dashboardStatsLoading}
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        <main className="page-content">
          {activeView === 'dashboard' && loadError && (
            <div className="error-banner" role="alert">
              <div className="error-banner-content">
                <AlertCircleIcon size={20} />
                <div>
                  <strong>Unable to load live data</strong>
                  <span>{loadError}</span>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleRefresh}
                disabled={isRefreshing}
              >
                {isRefreshing ? 'Retrying...' : 'Retry'}
              </button>
            </div>
          )}

          {activeView === 'dashboard' && (
            <>
              <section className="stats-grid" aria-label="Key metrics">
                <StatsCard
                  label="Active Students"
                  value={isLoading ? '—' : students.length}
                  hint={
                    isLoading
                      ? 'Loading records...'
                      : `${students.length} active student records`
                  }
                  icon={<UsersIcon size={22} />}
                  tone="indigo"
                />

                <StatsCard
                  label="Departments"
                  value={isLoading ? '—' : departmentStats.length}
                  hint={`${departmentStats.length} active departments`}
                  icon={<BuildingIcon size={22} />}
                  tone="emerald"
                />

                <StatsCard
                  label="Academic Years"
                  value={isLoading ? '—' : yearStats.length}
                  hint={
                    yearStats.length > 0
                      ? 'Distinct years enrolled'
                      : 'No year records yet'
                  }
                  icon={<CalendarIcon size={22} />}
                  tone="sky"
                />

                <StatsCard
                  label="Subjects"
                  value={dashboardStatsLoading ? '—' : subjectCount}
                  hint="Active subjects"
                  icon={<GraduationCapIcon size={22} />}
                  tone="amber"
                />

                <StatsCard
                  label="Lectures"
                  value={dashboardStatsLoading ? '—' : lectureCount}
                  hint="Active lectures"
                  icon={<CalendarIcon size={22} />}
                  tone="sky"
                />

                <StatsCard
                  label="Top Department"
                  value={
                    isLoading
                      ? '—'
                      : largestDepartment
                        ? largestDepartment.name
                        : '—'
                  }
                  hint={
                    largestDepartment
                      ? `${largestDepartment.count} ${
                          largestDepartment.count === 1
                            ? 'student'
                            : 'students'
                        } (${largestDepartment.percentage}%)`
                      : 'Add students to compare'
                  }
                  icon={<AwardIcon size={22} />}
                  tone="amber"
                  compact={Boolean(
                    largestDepartment && largestDepartment.name.length > 10
                  )}
                />
              </section>

              <div className="charts-grid">
                <DepartmentChart
                  stats={departmentStats}
                  isLoading={isLoading}
                  onSelectDepartment={handleSelectDepartment}
                />

                <YearChart
                  stats={yearStats}
                  isLoading={isLoading}
                  onSelectYear={handleSelectYear}
                />
              </div>

              <RecentStudents
                students={recentStudents}
                role={user.role}
                isLoading={isLoading}
                onViewAll={() => setActiveView('students')}
                onEdit={openEditModal}
                onAdd={openAddModal}
              />
            </>
          )}

          {activeView === 'students' && (
            <>
              {loadError && (
                <div className="error-banner" role="alert">
                  <span>{loadError}</span>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => refreshStudents()}
                    disabled={isRefreshing}
                  >
                    Retry
                  </button>
                </div>
              )}

              <StudentTable
                students={students}
                isLoading={isLoading}
                role={user.role}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                departmentFilter={departmentFilter}
                onDepartmentFilterChange={setDepartmentFilter}
                yearFilter={yearFilter}
                onYearFilterChange={setYearFilter}
                onClearFilters={handleClearFilters}
                onEdit={openEditModal}
                onDelete={(student) => setStudentToDelete(student)}
                onAdd={openAddModal}
              />
            </>
          )}

          {activeView === 'subjects' && <SubjectsPage />}

          {activeView === 'lectures' && <LecturesPage />}

          {activeView === 'attendance' &&
            (user.role === 'STUDENT' ? (
              <MyAttendancePage />
            ) : (
              <AttendancePage />
            ))}

          {activeView === 'userManagement' && user.role === 'ADMIN' && (
            <UserManagementPage
              students={students}
              onCreateUser={createUser}
            />
          )}

          {activeView === 'registrationRequests' && user.role === 'ADMIN' && (
            <RegistrationRequestsPage />
          )}
        </main>
      </div>

      {isFormOpen && (
        <StudentFormModal
          key={formSessionKey}
          editingStudent={editingStudent}
          existingDepartments={existingDepartments}
          isSubmitting={isSubmitting}
          onClose={closeFormModal}
          onSubmit={handleFormSubmit}
        />
      )}

      <ConfirmDialog
        student={studentToDelete}
        isDeleting={isDeleting}
        onCancel={() => !isDeleting && setStudentToDelete(null)}
        onConfirm={handleConfirmDelete}
      />

      <Toast toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

export default App;

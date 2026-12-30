
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import './App.css';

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
} from './components/Icons';

import RecentStudents from './components/RecentStudents';
import Sidebar from './components/Sidebar';
import StatsCard from './components/StatsCard';
import StudentFormModal from './components/StudentFormModal';
import StudentTable from './components/StudentTable';
import Toast from './components/Toast';
import Topbar from './components/Topbar';
import YearChart from './components/YearChart';

import SubjectsPage from './components/Subjects/SubjectsPage';
import LecturesPage from './components/lectures/LecturesPage';
import AttendancePage from './components/attendance/AttendancePage';

import {
  getDepartmentStats,
  getRecentStudents,
  getUniqueDepartments,
  getYearStats,
} from './utils/studentUtils';

function App() {
  const [students, setStudents] = useState([]);
  const [activeView, setActiveView] = useState('dashboard');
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
  }, []);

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
    attendance: {
      title: 'Attendance Management',
      subtitle: 'Mark and manage student attendance',
    },
  };

  const currentPage = pageMeta[activeView] || pageMeta.dashboard;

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
      />

      <div className="main-area">
        <Topbar
          title={currentPage.title}
          subtitle={currentPage.subtitle}
          searchQuery={searchQuery}
          onSearchChange={handleTopbarSearchChange}
          onAddClick={openAddModal}
          onRefresh={() => refreshStudents()}
          isRefreshing={isRefreshing || isLoading}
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
                onClick={() => refreshStudents()}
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
                  label="Total Students"
                  value={isLoading ? '—' : students.length}
                  hint={
                    isLoading
                      ? 'Loading records...'
                      : `${students.length} enrolled records`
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

          {activeView === 'attendance' && <AttendancePage />}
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

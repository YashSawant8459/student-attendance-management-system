
import { useMemo, useState } from 'react';
import {
  formatYearLabel,
  getAvatarGradient,
  getDepartmentStyle,
  getInitials,
  getUniqueDepartments,
  getUniqueYears,
} from '../utils/studentUtils';
import {
  CloseIcon,
  EditIcon,
  PlusIcon,
  SearchIcon,
  TrashIcon,
  UsersIcon,
} from './Icons';

function StudentTable({
  students,
  isLoading,
  searchQuery,
  onSearchChange,
  departmentFilter,
  onDepartmentFilterChange,
  yearFilter,
  onYearFilterChange,
  onClearFilters,
  onEdit,
  onDelete,
  onAdd,
  role,
}) {
  const [sortConfig, setSortConfig] = useState({
    key: 'id',
    direction: 'desc',
  });

  const departments = useMemo(
    () => getUniqueDepartments(students),
    [students]
  );

  const years = useMemo(() => getUniqueYears(students), [students]);

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    departmentFilter !== 'ALL' ||
    yearFilter !== 'ALL';

  const handleSort = (key) => {
    setSortConfig((prev) =>
      prev.key === key
        ? {
            key,
            direction: prev.direction === 'asc' ? 'desc' : 'asc',
          }
        : { key, direction: 'asc' }
    );
  };

  const filteredAndSortedStudents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = students.filter((student) => {
      const matchesSearch =
        !query ||
        (student.name || '').toLowerCase().includes(query) ||
        (student.rollNumber || '').toLowerCase().includes(query);

      const matchesDepartment =
        departmentFilter === 'ALL' ||
        (student.department || '').trim().toLowerCase() ===
          departmentFilter.toLowerCase();

      const matchesYear =
        yearFilter === 'ALL' ||
        String(student.year) === String(yearFilter);

      return matchesSearch && matchesDepartment && matchesYear;
    });

    const sorted = [...filtered].sort((a, b) => {
      const { key, direction } = sortConfig;
      const multiplier = direction === 'asc' ? 1 : -1;

      if (['id', 'year', 'semester'].includes(key)) {
        return (
          ((Number(a[key]) || 0) - (Number(b[key]) || 0)) * multiplier
        );
      }

      const valA = String(a[key] || '').toLowerCase();
      const valB = String(b[key] || '').toLowerCase();

      return valA.localeCompare(valB) * multiplier;
    });

    return sorted;
  }, [students, searchQuery, departmentFilter, yearFilter, sortConfig]);

  const renderSortIndicator = (key) => {
    if (sortConfig.key !== key) return null;

    return (
      <span className="sort-indicator" aria-hidden="true">
        {sortConfig.direction === 'asc' ? '▲' : '▼'}
      </span>
    );
  };

  return (
    <section className="card">
      <div className="table-toolbar">
        <div className="toolbar-left">
          <div className="search-input-wrap">
            <span className="search-input-icon">
              <SearchIcon size={16} />
            </span>

            <input
              type="text"
              placeholder="Search by name or roll number..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Filter students by name or roll number"
            />

            {searchQuery && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => onSearchChange('')}
                aria-label="Clear search query"
              >
                <CloseIcon size={12} />
              </button>
            )}
          </div>

          <select
            className="filter-select"
            value={departmentFilter}
            onChange={(e) => onDepartmentFilterChange(e.target.value)}
            aria-label="Filter by department"
          >
            <option value="ALL">All Departments</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>

          <select
            className="filter-select"
            value={yearFilter}
            onChange={(e) => onYearFilterChange(e.target.value)}
            aria-label="Filter by academic year"
          >
            <option value="ALL">All Years</option>
            {years.map((yr) => (
              <option key={yr} value={String(yr)}>
                {formatYearLabel(yr)}
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={onClearFilters}
            >
              Clear filters
            </button>
          )}
        </div>

        <div className="toolbar-right">
          <span className="result-count">
            Showing <strong>{filteredAndSortedStudents.length}</strong> of{' '}
            <strong>{students.length}</strong>
          </span>
        </div>
      </div>

      {isLoading ? (
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Student</th>
                <th>Roll Number</th>
                <th>Department</th>
                <th>Year</th>
                <th>Semester</th>
                {role === 'ADMIN' && (
                  <th className="th-actions">Actions</th>
                )}
              </tr>
            </thead>

            <tbody>
              {[1, 2, 3, 4, 5].map((n) => (
                <tr key={n}>
                  <td><div className="skeleton skeleton-line" style={{ width: 28 }} /></td>
                  <td>
                    <div className="student-cell">
                      <div className="skeleton skeleton-circle" />
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
                        <div className="skeleton skeleton-line" style={{ width: '55%' }} />
                        <div className="skeleton skeleton-line" style={{ width: '75%', height: 10 }} />
                      </div>
                    </div>
                  </td>
                  <td><div className="skeleton skeleton-line" style={{ width: 92 }} /></td>
                  <td><div className="skeleton skeleton-line" style={{ width: 112, height: 22 }} /></td>
                  <td><div className="skeleton skeleton-line" style={{ width: 70, height: 22 }} /></td>
                  <td><div className="skeleton skeleton-line" style={{ width: 70, height: 22 }} /></td>
                  {role === 'ADMIN' && (
                    <td>
                      <div className="actions-cell">
                        <div className="skeleton" style={{ width: 34, height: 34, borderRadius: 9 }} />
                        <div className="skeleton" style={{ width: 34, height: 34, borderRadius: 9 }} />
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : students.length === 0 ? (
        <div className="state-container">
          <div className="state-icon">
            <UsersIcon size={24} />
          </div>
          <p className="state-title">No student records found</p>
          <p className="state-desc">
            Your database currently has no students. Add your first student to get started.
          </p>
          <button
            type="button"
            className="btn btn-primary state-action"
            onClick={onAdd}
          >
            <PlusIcon size={16} />
            <span>Add First Student</span>
          </button>
        </div>
      ) : filteredAndSortedStudents.length === 0 ? (
        <div className="state-container">
          <div className="state-icon">
            <SearchIcon size={24} />
          </div>
          <p className="state-title">No matching students</p>
          <p className="state-desc">
            No records match your current search or filter criteria. Try a different name, roll number, or clear filters.
          </p>
          <button
            type="button"
            className="btn btn-secondary state-action"
            onClick={onClearFilters}
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>
                  <button type="button" className="sort-btn" onClick={() => handleSort('id')}>
                    ID {renderSortIndicator('id')}
                  </button>
                </th>
                <th>
                  <button type="button" className="sort-btn" onClick={() => handleSort('name')}>
                    Student {renderSortIndicator('name')}
                  </button>
                </th>
                <th>
                  <button type="button" className="sort-btn" onClick={() => handleSort('rollNumber')}>
                    Roll Number {renderSortIndicator('rollNumber')}
                  </button>
                </th>
                <th>
                  <button type="button" className="sort-btn" onClick={() => handleSort('department')}>
                    Department {renderSortIndicator('department')}
                  </button>
                </th>
                <th>
                  <button type="button" className="sort-btn" onClick={() => handleSort('year')}>
                    Year {renderSortIndicator('year')}
                  </button>
                </th>
                <th>
                  <button type="button" className="sort-btn" onClick={() => handleSort('semester')}>
                    Semester {renderSortIndicator('semester')}
                  </button>
                </th>
                {role === 'ADMIN' && (
                  <th className="th-actions">Actions</th>
                )}
              </tr>
            </thead>

            <tbody>
              {filteredAndSortedStudents.map((student) => {
                const deptStyle = getDepartmentStyle(student.department);

                return (
                  <tr key={student.id}>
                    <td className="cell-id">#{student.id}</td>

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
                          style={{
                            backgroundColor: deptStyle.bar,
                            width: 6,
                            height: 6,
                          }}
                        />
                        {student.department}
                      </span>
                    </td>

                    <td>
                      <span className="year-pill">
                        {formatYearLabel(student.year)}
                      </span>
                    </td>

                    <td>
                      <span className="year-pill">
                        {student.semester
                          ? `Semester ${student.semester}`
                          : 'Not assigned'}
                      </span>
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

                          <button
                            type="button"
                            className="icon-btn delete"
                            onClick={() => onDelete(student)}
                            title={`Delete ${student.name}`}
                            aria-label={`Delete ${student.name}`}
                          >
                            <TrashIcon size={15} />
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

export default StudentTable;

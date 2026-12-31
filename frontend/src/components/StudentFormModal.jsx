
import { useEffect, useState } from 'react';
import { CloseIcon } from './Icons';

const DEFAULT_DEPARTMENTS = [
  'Computer Science and Business System',
  'Computer Science',
  'Information Technology',
  'Electronics',
  'Mechanical',
  'Civil',
  'Electrical',
];

function getInitialFormValues(student) {
  if (!student) {
    return {
      name: '',
      email: '',
      rollNumber: '',
      department: '',
      year: '',
      semester: '',
    };
  }

  return {
    name: student.name || '',
    email: student.email || '',
    rollNumber: student.rollNumber || '',
    department: student.department || '',
    year:
      student.year !== undefined && student.year !== null
        ? String(student.year)
        : '',
    semester:
      student.semester !== undefined && student.semester !== null
        ? String(student.semester)
        : '',
  };
}

function validateForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Student name is required.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!values.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.rollNumber.trim()) {
    errors.rollNumber = 'Roll number is required.';
  }

  if (!values.department.trim()) {
    errors.department = 'Department is required.';
  }

  const yearNum = Number(values.year);

  if (values.year === '' || values.year === null) {
    errors.year = 'Year is required.';
  } else if (!Number.isInteger(yearNum) || yearNum < 1) {
    errors.year = 'Please enter a valid positive year number.';
  }

  const semesterNum = Number(values.semester);

  if (values.semester === '') {
    errors.semester = 'Semester is required.';
  } else if (
    !Number.isInteger(semesterNum) ||
    semesterNum < 1 ||
    semesterNum > 8
  ) {
    errors.semester = 'Please select a valid semester (1–8).';
  }

  return errors;
}

function StudentFormModal({
  editingStudent,
  existingDepartments,
  isSubmitting,
  onClose,
  onSubmit,
}) {
  const [form, setForm] = useState(() =>
    getInitialFormValues(editingStudent)
  );

  const [errors, setErrors] = useState({});

  const departmentSuggestions = Array.from(
    new Set([...existingDepartments, ...DEFAULT_DEPARTMENTS])
  ).sort((a, b) => a.localeCompare(b));

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isSubmitting) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSubmitting, onClose]);

  const isEditing = Boolean(editingStudent);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateForm(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSubmit({
      name: form.name.trim(),
      email: form.email.trim(),
      rollNumber: form.rollNumber.trim(),
      department: form.department.trim(),
      year: Number(form.year),
      semester: Number(form.semester),
    });
  };

  return (
    <div
      className="modal-overlay"
      onClick={() => !isSubmitting && onClose()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-modal-title"
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 id="student-modal-title" className="modal-title">
              {isEditing ? 'Edit Student Record' : 'Add New Student'}
            </h2>

            <p className="modal-subtitle">
              {isEditing
                ? `Update academic details for ${editingStudent.name}.`
                : 'Fill in the details below to enroll a new student.'}
            </p>
          </div>

          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close modal"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="modal-body">
            <div className="form-grid">
              <div className="form-field full">
                <label htmlFor="student-name" className="form-label">
                  Full Name<span className="form-required">*</span>
                </label>

                <input
                  id="student-name"
                  name="name"
                  type="text"
                  className={`form-input ${errors.name ? 'has-error' : ''}`}
                  placeholder="e.g. Aarav Sharma"
                  value={form.name}
                  onChange={handleChange}
                  autoFocus
                />

                {errors.name && (
                  <span className="form-error">{errors.name}</span>
                )}
              </div>

              <div className="form-field full">
                <label htmlFor="student-email" className="form-label">
                  Email Address<span className="form-required">*</span>
                </label>

                <input
                  id="student-email"
                  name="email"
                  type="email"
                  className={`form-input ${errors.email ? 'has-error' : ''}`}
                  placeholder="e.g. aarav.sharma@college.edu"
                  value={form.email}
                  onChange={handleChange}
                />

                {errors.email && (
                  <span className="form-error">{errors.email}</span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="student-roll" className="form-label">
                  Roll Number<span className="form-required">*</span>
                </label>

                <input
                  id="student-roll"
                  name="rollNumber"
                  type="text"
                  className={`form-input ${errors.rollNumber ? 'has-error' : ''}`}
                  placeholder="e.g. CS2025-014"
                  value={form.rollNumber}
                  onChange={handleChange}
                />

                {errors.rollNumber && (
                  <span className="form-error">{errors.rollNumber}</span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="student-year" className="form-label">
                  Year<span className="form-required">*</span>
                </label>

                <input
                  id="student-year"
                  name="year"
                  type="number"
                  min="1"
                  step="1"
                  className={`form-input ${errors.year ? 'has-error' : ''}`}
                  placeholder="e.g. 1, 2, 3, 4"
                  value={form.year}
                  onChange={handleChange}
                />

                {errors.year && (
                  <span className="form-error">{errors.year}</span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="student-semester" className="form-label">
                  Semester<span className="form-required">*</span>
                </label>

                <select
                  id="student-semester"
                  name="semester"
                  className={`form-input ${errors.semester ? 'has-error' : ''}`}
                  value={form.semester}
                  onChange={handleChange}
                >
                  <option value="">Select Semester</option>

                  {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                    <option key={sem} value={sem}>
                      Semester {sem}
                    </option>
                  ))}
                </select>

                {errors.semester && (
                  <span className="form-error">{errors.semester}</span>
                )}
              </div>

              <div className="form-field full">
                <label htmlFor="student-department" className="form-label">
                  Department<span className="form-required">*</span>
                </label>

                <input
                  id="student-department"
                  name="department"
                  type="text"
                  list="department-options"
                  className={`form-input ${errors.department ? 'has-error' : ''}`}
                  placeholder="Select or type department (e.g. Computer Science)"
                  value={form.department}
                  onChange={handleChange}
                />

                <datalist id="department-options">
                  {departmentSuggestions.map((dept) => (
                    <option key={dept} value={dept} />
                  ))}
                </datalist>

                {errors.department && (
                  <span className="form-error">{errors.department}</span>
                )}
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? isEditing
                  ? 'Saving Changes...'
                  : 'Adding Student...'
                : isEditing
                  ? 'Save Changes'
                  : 'Add Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default StudentFormModal;

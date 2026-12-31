
import { useState } from 'react';
import './UserManagementPage.css';

function UserManagementPage({ students = [], onCreateUser }) {
  const [form, setForm] = useState({
    username: '',
    password: '',
    role: 'STUDENT',
    studentId: '',
  });

  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
    setMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password.length < 8) {
      setMessage('Password must contain at least 8 characters.');
      return;
    }

    if (form.role === 'STUDENT' && !form.studentId) {
      setMessage('Please select a student.');
      return;
    }

    try {
      setIsSubmitting(true);

      await onCreateUser({
        username: form.username.trim(),
        password: form.password,
        role: form.role,
        studentId:
          form.role === 'STUDENT'
            ? Number(form.studentId)
            : null,
      });

      setMessage('Account created successfully!');
      setForm({
        username: '',
        password: '',
        role: 'STUDENT',
        studentId: '',
      });
    } catch (error) {
      setMessage(
        error.message || 'Unable to create account.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="user-management-page">
      <div className="user-management-header">
        <div>
          <h1>Account Management</h1>
          <p>
            Create and manage login accounts for teachers
            and students.
          </p>
        </div>
        <div className="user-management-icon">👥</div>
      </div>

      <div className="user-management-card">
        <div className="user-management-card-header">
          <div>
            <h2>Create New Account</h2>
            <p>Enter the account details below.</p>
          </div>
          <span className="admin-only-badge">
            ADMIN ONLY
          </span>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="user-form-grid">
            <div className="user-form-group">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                name="username"
                type="text"
                placeholder="Enter username"
                value={form.username}
                onChange={handleChange}
                required
              />
            </div>

            <div className="user-form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Minimum 8 characters"
                value={form.password}
                onChange={handleChange}
                minLength={8}
                required
              />
            </div>

            <div className="user-form-group">
              <label htmlFor="role">Account Role</label>
              <select
                id="role"
                name="role"
                value={form.role}
                onChange={handleChange}
              >
                <option value="STUDENT">Student</option>
                <option value="TEACHER">Teacher</option>
              </select>
            </div>

            {form.role === 'STUDENT' && (
              <div className="user-form-group">
                <label htmlFor="studentId">
                  Link Student Record
                </label>
                <select
                  id="studentId"
                  name="studentId"
                  value={form.studentId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a student</option>
                  {students.map((student) => (
                    <option
                      key={student.id}
                      value={student.id}
                    >
                      {student.name} (ID: {student.id})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="user-form-footer">
            <p>
              Student accounts must be linked to an
              existing student record.
            </p>

            <button
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? 'Creating...'
                : '+ Create Account'}
            </button>
          </div>

          {message && (
            <div className="user-form-message">
              {message}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default UserManagementPage;

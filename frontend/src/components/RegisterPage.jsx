
import { useState } from 'react';
import { registerUser } from '../api/registrationApi';

function RegisterPage({ onBackToLogin }) {
  const [role, setRole] = useState('STUDENT');

  const [formData, setFormData] = useState({
    username: '',
    password: '',
    name: '',
    email: '',
    rollNumber: '',
    department: '',
    year: '',
    semester: '',
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
    setMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    try {
      const response = await registerUser({
        ...formData,
        role,
        year: formData.year ? Number(formData.year) : null,
        semester: formData.semester
          ? Number(formData.semester)
          : null,
      });

      setMessage(response.message);

      setFormData({
        username: '',
        password: '',
        name: '',
        email: '',
        rollNumber: '',
        department: '',
        year: '',
        semester: '',
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Registration failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">

        <div className="register-header">
          <div className="register-logo">SM</div>
          <h1>Create your account</h1>
          <p>Join the Student Management System</p>
        </div>

        <div className="register-role-section">
          <label>Register as</label>

          <div className="register-role-toggle">
            <button
              type="button"
              className={role === 'STUDENT' ? 'active' : ''}
              onClick={() => {
                setRole('STUDENT');
                setMessage('');
                setError('');
              }}
            >
              Student
            </button>

            <button
              type="button"
              className={role === 'TEACHER' ? 'active' : ''}
              onClick={() => {
                setRole('TEACHER');
                setMessage('');
                setError('');
              }}
            >
              Teacher
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="register-section-heading">
            <h3>Personal Information</h3>
            <span>01</span>
          </div>

          <div className="register-field">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              autoComplete="name"
              required
            />
          </div>

          <div className="register-field">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />
          </div>

          {role === 'STUDENT' && (
            <>
              <div className="register-section-heading">
                <h3>Academic Information</h3>
                <span>02</span>
              </div>

              <div className="register-field">
                <label>Roll Number</label>
                <input
                  name="rollNumber"
                  placeholder="Enter roll number (if enrolled)"
                  value={formData.rollNumber}
                  onChange={handleChange}
                />
              </div>

              <div className="register-field">
                <label>Department</label>
                <input
                  name="department"
                  placeholder="e.g. Computer Science"
                  value={formData.department}
                  onChange={handleChange}
                />
              </div>

              <div className="register-grid">
                <div className="register-field">
                  <label>Year</label>
                  <select
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                  >
                    <option value="">Select year</option>
                    {[1, 2, 3, 4].map((year) => (
                      <option key={year} value={year}>
                        Year {year}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="register-field">
                  <label>Semester</label>
                  <select
                    name="semester"
                    value={formData.semester}
                    onChange={handleChange}
                  >
                    <option value="">Select semester</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((semester) => (
                      <option key={semester} value={semester}>
                        Semester {semester}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </>
          )}

          <div className="register-section-heading">
            <h3>Login Credentials</h3>
            <span>{role === 'STUDENT' ? '03' : '02'}</span>
          </div>

          <div className="register-field">
            <label>Username</label>
            <input
              name="username"
              placeholder="Choose a username"
              value={formData.username}
              onChange={handleChange}
              autoComplete="username"
              required
            />
          </div>

          <div className="register-field">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Minimum 8 characters"
              minLength="8"
              value={formData.password}
              onChange={handleChange}
              autoComplete="new-password"
              required
            />
          </div>

          {message && (
            <div className="register-alert success">
              {message}
            </div>
          )}

          {error && (
            <div className="register-alert error">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="register-submit-btn"
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>

        </form>

        <div className="register-footer">
          <span>Already have an account?</span>
          <button type="button" onClick={onBackToLogin}>
            Sign in
          </button>
        </div>

      </div>
    </div>
  );
}

export default RegisterPage;

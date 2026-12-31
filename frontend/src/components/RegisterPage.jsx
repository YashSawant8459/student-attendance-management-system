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
        semester: formData.semester ? Number(formData.semester) : null,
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
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Create Account</h2>
        <p>Register as a student or teacher</p>

        <label>Account Type</label>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="STUDENT">Student</option>
          <option value="TEACHER">Teacher</option>
        </select>

        <label>Full Name</label>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        {role === 'STUDENT' && (
          <>
            <label>Roll Number (if already enrolled)</label>
            <input
              name="rollNumber"
              value={formData.rollNumber}
              onChange={handleChange}
            />

            <label>Department</label>
            <input
              name="department"
              value={formData.department}
              onChange={handleChange}
            />

            <label>Year</label>
            <input
              type="number"
              name="year"
              min="1"
              max="4"
              value={formData.year}
              onChange={handleChange}
            />

            <label>Semester</label>
            <input
              type="number"
              name="semester"
              min="1"
              max="8"
              value={formData.semester}
              onChange={handleChange}
            />
          </>
        )}

        <label>Username</label>
        <input
          name="username"
          value={formData.username}
          onChange={handleChange}
          required
        />

        <label>Password (minimum 8 characters)</label>
        <input
          type="password"
          name="password"
          minLength="8"
          value={formData.password}
          onChange={handleChange}
          required
        />

        {message && <p style={{ color: 'green' }}>{message}</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? 'Submitting...' : 'Register'}
        </button>

        <button type="button" onClick={onBackToLogin}>
          Back to Login
        </button>
      </form>
    </div>
  );
}

export default RegisterPage;
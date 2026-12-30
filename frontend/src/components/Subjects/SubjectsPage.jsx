
import { useEffect, useState } from 'react';
import {
  getSubjects,
  createSubject,
  deleteSubject,
} from '../../api/subjectApi';

function SubjectsPage() {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    subjectName: '',
    subjectCode: '',
    department: '',
    year: '',
    semester: '',
  });

  const loadSubjects = async () => {
    try {
      setLoading(true);
      const data = await getSubjects();
      setSubjects(data);
      setError('');
    } catch (err) {
      setError('Could not load subjects. Check whether the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSubjects();
  }, []);

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await createSubject({
        ...form,
        year: Number(form.year),
        semester: Number(form.semester),
      });

      setForm({
        subjectName: '',
        subjectCode: '',
        department: '',
        year: '',
        semester: '',
      });

      await loadSubjects();
    } catch (err) {
      setError(err.response?.data?.error || 'Could not add subject.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this subject?')) {
      return;
    }

    try {
      await deleteSubject(id);
      await loadSubjects();
    } catch (err) {
      setError(err.response?.data?.error || 'Could not delete subject.');
    }
  };

  return (
    <div className="page-content">
      <h2>Subjects</h2>
      <p>Manage subjects by department, year and semester.</p>

      <form onSubmit={handleSubmit} className="subject-form">
        <input
          name="subjectName"
          placeholder="Subject Name"
          value={form.subjectName}
          onChange={handleChange}
          required
        />

        <input
          name="subjectCode"
          placeholder="Subject Code"
          value={form.subjectCode}
          onChange={handleChange}
          required
        />

        <input
          name="department"
          placeholder="Department (e.g. CSBS)"
          value={form.department}
          onChange={handleChange}
          required
        />

        <input
          name="year"
          type="number"
          min="1"
          placeholder="Year"
          value={form.year}
          onChange={handleChange}
          required
        />

        <input
          name="semester"
          type="number"
          min="1"
          max="8"
          placeholder="Semester"
          value={form.semester}
          onChange={handleChange}
          required
        />

        <button type="submit">Add Subject</button>
      </form>

      {error && <p className="error-message">{error}</p>}

      {loading ? (
        <p>Loading subjects...</p>
      ) : subjects.length === 0 ? (
        <p>No subjects found. Add your first subject above.</p>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>Subject</th>
              <th>Code</th>
              <th>Department</th>
              <th>Year</th>
              <th>Semester</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {subjects.map((subject) => (
              <tr key={subject.id}>
                <td>{subject.subjectName}</td>
                <td>{subject.subjectCode}</td>
                <td>{subject.department}</td>
                <td>{subject.year}</td>
                <td>{subject.semester}</td>
                <td>
                  <button
                    type="button"
                    onClick={() => handleDelete(subject.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default SubjectsPage;

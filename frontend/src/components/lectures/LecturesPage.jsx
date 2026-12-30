
import { useEffect, useState } from 'react';
import {
  getLectures,
  createLecture,
  deleteLecture,
} from '../../api/lectureApi';
import { getSubjects } from '../../api/subjectApi';

function LecturesPage() {
  const [lectures, setLectures] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    subjectId: '',
    lectureDate: '',
    periodNumber: '',
    startTime: '',
    endTime: '',
  });

  const loadData = async () => {
    try {
      setLoading(true);

      const [lectureData, subjectData] = await Promise.all([
        getLectures(),
        getSubjects(),
      ]);

      setLectures(lectureData);
      setSubjects(subjectData);
      setError('');
    } catch (err) {
      setError('Could not load lectures or subjects. Check the backend.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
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
      await createLecture({
        subject: {
          id: Number(form.subjectId),
        },
        lectureDate: form.lectureDate,
        periodNumber: Number(form.periodNumber),
        startTime: form.startTime,
        endTime: form.endTime,
      });

      setForm({
        subjectId: '',
        lectureDate: '',
        periodNumber: '',
        startTime: '',
        endTime: '',
      });

      await loadData();
    } catch (err) {
      setError(
        err.response?.data?.error ||
        'Could not schedule lecture. Check whether this period already exists.'
      );
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this lecture?')) {
      return;
    }

    try {
      await deleteLecture(id);
      await loadData();
    } catch (err) {
      setError(err.response?.data?.error || 'Could not delete lecture.');
    }
  };

  const getSubjectName = (lecture) => {
    if (lecture.subject?.subjectName) {
      return lecture.subject.subjectName;
    }

    return subjects.find(
      (subject) => subject.id === lecture.subject?.id
    )?.subjectName || 'Unknown subject';
  };

  return (
    <div className="page-content">
      <h2>Lectures</h2>
      <p>Schedule and manage subject-wise lectures.</p>

      <form onSubmit={handleSubmit} className="subject-form">
        <select
          name="subjectId"
          value={form.subjectId}
          onChange={handleChange}
          required
        >
          <option value="">Select Subject</option>
          {subjects.map((subject) => (
            <option key={subject.id} value={subject.id}>
              {subject.subjectName} ({subject.subjectCode})
            </option>
          ))}
        </select>

        <input
          name="lectureDate"
          type="date"
          value={form.lectureDate}
          onChange={handleChange}
          required
        />

        <input
          name="periodNumber"
          type="number"
          min="1"
          placeholder="Period Number"
          value={form.periodNumber}
          onChange={handleChange}
          required
        />

        <label>
          Start Time
          <input
            name="startTime"
            type="time"
            value={form.startTime}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          End Time
          <input
            name="endTime"
            type="time"
            value={form.endTime}
            onChange={handleChange}
            required
          />
        </label>

        <button type="submit">Schedule Lecture</button>
      </form>

      {error && <p className="error-message">{error}</p>}

      {loading ? (
        <p>Loading lectures...</p>
      ) : lectures.length === 0 ? (
        <p>No lectures scheduled yet.</p>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>Subject</th>
              <th>Date</th>
              <th>Period</th>
              <th>Start</th>
              <th>End</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {lectures.map((lecture) => (
              <tr key={lecture.id}>
                <td>{getSubjectName(lecture)}</td>
                <td>{lecture.lectureDate}</td>
                <td>{lecture.periodNumber}</td>
                <td>{lecture.startTime}</td>
                <td>{lecture.endTime}</td>
                <td>
                  <button
                    type="button"
                    onClick={() => handleDelete(lecture.id)}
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

export default LecturesPage;

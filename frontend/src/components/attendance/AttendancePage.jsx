
import { useEffect, useState } from 'react';
import { getLectures } from '../../api/lectureApi';
import {
  getLectureAttendance,
  markBulkAttendance,
} from '../../api/attendanceApi';

function AttendancePage() {
  const [lectures, setLectures] = useState([]);
  const [selectedLecture, setSelectedLecture] = useState('');
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const loadLectures = async () => {
      try {
        const data = await getLectures();
        setLectures(data);
      } catch (err) {
        setError('Could not load lectures. Check the backend.');
      }
    };

    loadLectures();
  }, []);

  const handleLectureChange = async (event) => {
    const lectureId = event.target.value;

    setSelectedLecture(lectureId);
    setStudents([]);
    setAttendance({});
    setError('');
    setSuccess('');

    if (!lectureId) return;

    try {
      setLoading(true);

      const data = await getLectureAttendance(lectureId);
      setStudents(data);

      const initialAttendance = {};

      data.forEach((student) => {
        if (student.status !== 'NOT_MARKED') {
          initialAttendance[student.studentId] = student.status;
        }
      });

      setAttendance(initialAttendance);
    } catch (err) {
      setError('Could not load students for this lecture.');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = (studentId, status) => {
    setAttendance((previous) => ({
      ...previous,
      [studentId]: status,
    }));

    setSuccess('');
  };

  const handleSave = async () => {
    const unmarkedStudents = students.filter(
      (student) => !attendance[student.studentId]
    );

    if (unmarkedStudents.length > 0) {
      setError('Please mark attendance for every student.');
      return;
    }

    try {
      setSaving(true);
      setError('');
      setSuccess('');

      await markBulkAttendance({
        lectureId: Number(selectedLecture),
        attendanceList: students.map((student) => ({
          studentId: student.studentId,
          status: attendance[student.studentId],
        })),
      });

      setSuccess('Attendance saved successfully!');
    } catch (err) {
      setError(
        err.response?.data?.error ||
        'Could not save attendance.'
      );
    } finally {
      setSaving(false);
    }
  };

  const presentCount = students.filter(
    (student) => attendance[student.studentId] === 'PRESENT'
  ).length;

  const absentCount = students.filter(
    (student) => attendance[student.studentId] === 'ABSENT'
  ).length;

  return (
    <div className="page-content">
      <h2>Attendance</h2>
      <p>Mark attendance for students in a scheduled lecture.</p>

      <div className="attendance-selector">
        <label htmlFor="lectureSelect">Select Lecture</label>

        <select
          id="lectureSelect"
          value={selectedLecture}
          onChange={handleLectureChange}
        >
          <option value="">Choose a lecture</option>

          {lectures.map((lecture) => (
            <option key={lecture.id} value={lecture.id}>
              {lecture.subject?.subjectName || 'Subject'} —{' '}
              {lecture.lectureDate} — Period {lecture.periodNumber}
            </option>
          ))}
        </select>
      </div>

      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}

      {loading && <p>Loading students...</p>}

      {selectedLecture && !loading && (
        <>
          <div className="attendance-summary">
            <div>Total Students: {students.length}</div>
            <div>Present: {presentCount}</div>
            <div>Absent: {absentCount}</div>
          </div>

          {students.length === 0 ? (
            <p>
              No students found for this lecture's department, year and
              semester.
            </p>
          ) : (
            <>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Roll Number</th>
                    <th>Student Name</th>
                    <th>Attendance</th>
                  </tr>
                </thead>

                <tbody>
                  {students.map((student) => (
                    <tr key={student.studentId}>
                      <td>{student.rollNumber}</td>
                      <td>{student.studentName}</td>
                      <td>
                        <select
                          value={attendance[student.studentId] || ''}
                          onChange={(event) =>
                            handleStatusChange(
                              student.studentId,
                              event.target.value
                            )
                          }
                        >
                          <option value="">Not Marked</option>
                          <option value="PRESENT">Present</option>
                          <option value="ABSENT">Absent</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
              >
                {saving ? 'Saving...' : 'Save Attendance'}
              </button>
            </>
          )}
        </>
      )}
    </div>
  );
}

export default AttendancePage;

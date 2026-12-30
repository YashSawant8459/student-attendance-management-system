
import { useEffect, useState } from 'react';
import { getMyAttendance } from '../../api/attendanceApi';

function MyAttendancePage() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadAttendance = async () => {
      try {
        const data = await getMyAttendance();
        setRecords(data);
      } catch (err) {
        setError(
          err.response?.data?.error ||
          'Could not load your attendance.'
        );
      } finally {
        setLoading(false);
      }
    };

    loadAttendance();
  }, []);

  if (loading) {
    return <div className="page-content">Loading your attendance...</div>;
  }

  return (
    <div className="page-content">
      <h2>My Attendance</h2>
      <p>Your personal attendance records.</p>

      {error && <p className="error-message">{error}</p>}

      {!error && records.length === 0 && (
        <p>No attendance records found.</p>
      )}

      {records.length > 0 && (
        <>
          <div className="attendance-summary">
            <div>Total Lectures: {records.length}</div>
            <div>
              Present: {
                records.filter((record) => record.status === 'PRESENT').length
              }
            </div>
            <div>
              Absent: {
                records.filter((record) => record.status === 'ABSENT').length
              }
            </div>
          </div>

          <table className="data-table">
            <thead>
              <tr>
                <th>Roll Number</th>
                <th>Student Name</th>
                <th>Subject</th>
                <th>Lecture Date</th>
                <th>Period</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {records.map((record) => (
                <tr key={record.id}>
                  <td>{record.student?.rollNumber || 'N/A'}</td>
                  <td>{record.student?.name || 'N/A'}</td>
                  <td>
                    {record.lecture?.subject?.subjectName || 'N/A'}
                  </td>
                  <td>{record.lecture?.lectureDate || 'N/A'}</td>
                  <td>{record.lecture?.periodNumber || 'N/A'}</td>
                  <td>{record.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}

export default MyAttendancePage;

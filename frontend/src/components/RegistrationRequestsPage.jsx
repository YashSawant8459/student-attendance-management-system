
import { useEffect, useState } from 'react';
import {
  getPendingRegistrations,
  approveRegistration,
  rejectRegistration,
} from '../api/registrationAdminApi';

function RegistrationRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [processingId, setProcessingId] = useState(null);

  const loadRequests = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getPendingRegistrations();
      setRequests(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load registration requests.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleApprove = async (id) => {
    try {
      setProcessingId(id);
      setError('');
      setMessage('');

      await approveRegistration(id);
      setMessage('Registration approved successfully.');
      await loadRequests();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to approve registration.'
      );
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async (id) => {
    if (!window.confirm('Are you sure you want to reject this request?')) {
      return;
    }

    try {
      setProcessingId(id);
      setError('');
      setMessage('');

      await rejectRegistration(id);
      setMessage('Registration rejected successfully.');
      await loadRequests();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to reject registration.'
      );
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="registration-requests-page">
      <div className="registration-requests-header">
        <div>
          <h2>Registration Requests</h2>
          <p>Review and manage student and teacher account requests.</p>
        </div>

        <div className="pending-count-card">
          <span>Pending Requests</span>
          <strong>{requests.length}</strong>
        </div>
      </div>

      {message && (
        <div className="registration-notice success-notice">
          {message}
        </div>
      )}

      {error && (
        <div className="registration-notice error-notice">
          {error}
        </div>
      )}

      <div className="registration-requests-card">
        <div className="registration-table-heading">
          <div>
            <h3>Pending Applications</h3>
            <p>Approve or reject submitted registration requests.</p>
          </div>
        </div>

        {loading ? (
          <div className="registration-empty-state">
            Loading registration requests...
          </div>
        ) : requests.length === 0 ? (
          <div className="registration-empty-state">
            <div className="empty-state-icon">✓</div>
            <h3>All caught up!</h3>
            <p>There are no pending registration requests.</p>
          </div>
        ) : (
          <div className="registration-table-wrapper">
            <table className="registration-requests-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Roll Number</th>
                  <th>Department</th>
                  <th>Year</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {requests.map((request) => (
                  <tr key={request.id}>
                    <td className="request-name">{request.name}</td>
                    <td>{request.username}</td>
                    <td>{request.email}</td>
                    <td>
                      <span
                        className={`request-role ${
                          request.role?.toLowerCase() === 'teacher'
                            ? 'teacher-role'
                            : 'student-role'
                        }`}
                      >
                        {request.role}
                      </span>
                    </td>
                    <td>{request.rollNumber || '-'}</td>
                    <td>{request.department || '-'}</td>
                    <td>{request.year || '-'}</td>
                    <td>
                      <div className="request-actions">
                        <button
                          className="approve-request-btn"
                          onClick={() => handleApprove(request.id)}
                          disabled={processingId !== null}
                        >
                          {processingId === request.id
                            ? 'Processing...'
                            : 'Approve'}
                        </button>

                        <button
                          className="reject-request-btn"
                          onClick={() => handleReject(request.id)}
                          disabled={processingId !== null}
                        >
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default RegistrationRequestsPage;

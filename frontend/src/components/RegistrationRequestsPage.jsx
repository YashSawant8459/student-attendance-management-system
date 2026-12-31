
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
      setMessage('');
      await approveRegistration(id);
      setMessage('Registration approved successfully.');
      await loadRequests();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to approve registration.'
      );
    }
  };

  const handleReject = async (id) => {
    if (!window.confirm('Are you sure you want to reject this request?')) {
      return;
    }

    try {
      setMessage('');
      await rejectRegistration(id);
      setMessage('Registration rejected.');
      await loadRequests();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to reject registration.'
      );
    }
  };

  if (loading) {
    return <p>Loading registration requests...</p>;
  }

  return (
    <div>
      <h2>Registration Requests</h2>
      <p>Review and manage new student and teacher accounts.</p>

      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {requests.length === 0 ? (
        <p>No pending registration requests.</p>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table>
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
                  <td>{request.name}</td>
                  <td>{request.username}</td>
                  <td>{request.email}</td>
                  <td>{request.role}</td>
                  <td>{request.rollNumber || '-'}</td>
                  <td>{request.department || '-'}</td>
                  <td>{request.year || '-'}</td>
                  <td>
                    <button
                      onClick={() => handleApprove(request.id)}
                    >
                      Approve
                    </button>

                    <button
                      onClick={() => handleReject(request.id)}
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default RegistrationRequestsPage;

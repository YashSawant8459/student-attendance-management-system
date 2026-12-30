import apiClient from './apiClient';

// Get attendance records for a lecture
export const getLectureAttendance = async (lectureId) => {
  const response = await apiClient.get(
    `/attendance/lecture/${lectureId}/students`
  );
  return Array.isArray(response.data) ? response.data : [];
};

// Mark attendance for multiple students
export const markBulkAttendance = async (attendanceData) => {
  const response = await apiClient.post('/attendance/bulk', attendanceData);
  return response.data;
};

// Get a student's attendance percentage for a subject
export const getAttendancePercentage = async (studentId, subjectId) => {
  const response = await apiClient.get('/attendance/percentage', {
    params: { studentId, subjectId },
  });
  return response.data;
};

// Get the logged-in student's own attendance
export const getMyAttendance = async () => {
  const response = await apiClient.get('/attendance/my');
  return Array.isArray(response.data) ? response.data : [];
};

import axios from 'axios';

const API_URL = 'http://localhost:8080/api/attendance';

const apiClient = axios.create({
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Get attendance records for a lecture
export const getLectureAttendance = async (lectureId) => {
  const response = await apiClient.get(
    `${API_URL}/lecture/${lectureId}/students`
  );
  return Array.isArray(response.data) ? response.data : [];
};

// Mark attendance for multiple students
export const markBulkAttendance = async (attendanceData) => {
  const response = await apiClient.post(`${API_URL}/bulk`, attendanceData);
  return response.data;
};

// Get a student's attendance percentage for a subject
export const getAttendancePercentage = async (studentId, subjectId) => {
  const response = await apiClient.get(`${API_URL}/percentage`, {
    params: { studentId, subjectId },
  });
  return response.data;
};

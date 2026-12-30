import axios from 'axios';

export const API_BASE_URL = 'http://localhost:8080/api/students';

const apiClient = axios.create({
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

/**
 * Fetch all student records from the Spring Boot backend.
 */
export const getStudents = async () => {
  const response = await apiClient.get(API_BASE_URL);
  return Array.isArray(response.data) ? response.data : [];
};

/**
 * Add a new student record.
 */
export const createStudent = async (studentData) => {
  const response = await apiClient.post(API_BASE_URL, studentData);
  return response.data;
};

/**
 * Update an existing student record by ID.
 */
export const updateStudent = async (id, studentData) => {
  const response = await apiClient.put(`${API_BASE_URL}/${id}`, studentData);
  return response.data;
};

/**
 * Delete a student record by ID.
 */
export const deleteStudentById = async (id) => {
  const response = await apiClient.delete(`${API_BASE_URL}/${id}`);
  return response.data;
};

/**
 * Extract a clear, user-friendly error message from an Axios error.
 */
export const getApiErrorMessage = (error, fallbackMessage) => {
  if (error?.code === 'ERR_NETWORK' || !error?.response) {
    return 'Cannot reach the backend server at http://localhost:8080. Please make sure Spring Boot is running.';
  }

  const serverData = error.response?.data;
  if (typeof serverData === 'string' && serverData.trim().length > 0 && serverData.length < 180) {
    return serverData;
  }
  if (serverData?.message) {
    return serverData.message;
  }

  return fallbackMessage || 'Something went wrong. Please try again.';
};

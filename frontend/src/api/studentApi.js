import apiClient from './apiClient';

export const getStudents = async () => {
  const response = await apiClient.get('/students');
  return Array.isArray(response.data) ? response.data : [];
};

export const createStudent = async (studentData) => {
  const response = await apiClient.post('/students', studentData);
  return response.data;
};

export const updateStudent = async (id, studentData) => {
  const response = await apiClient.put(`/students/${id}`, studentData);
  return response.data;
};

export const deleteStudentById = async (id) => {
  const response = await apiClient.delete(`/students/${id}`);
  return response.data;
};

export const getApiErrorMessage = (error, fallbackMessage) => {
  if (error?.code === 'ERR_NETWORK' || !error?.response) {
    return `Cannot reach the backend server at ${apiClient.defaults.baseURL}. Please check the backend deployment and connection.`;
  }

  const serverData = error.response?.data;

  if (
    typeof serverData === 'string' &&
    serverData.trim().length > 0 &&
    serverData.length < 180
  ) {
    return serverData;
  }

  if (serverData?.message) return serverData.message;
  if (serverData?.error) return serverData.error;

  return fallbackMessage || 'Something went wrong. Please try again.';
};
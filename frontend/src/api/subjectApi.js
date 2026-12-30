
import axios from 'axios';

const API_URL = 'http://localhost:8080/api/subjects';

const apiClient = axios.create({
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Get all subjects
export const getSubjects = async () => {
  const response = await apiClient.get(API_URL);
  return Array.isArray(response.data) ? response.data : [];
};

// Add a subject
export const createSubject = async (subjectData) => {
  const response = await apiClient.post(API_URL, subjectData);
  return response.data;
};

// Delete a subject
export const deleteSubject = async (id) => {
  const response = await apiClient.delete(`${API_URL}/${id}`);
  return response.data;
};

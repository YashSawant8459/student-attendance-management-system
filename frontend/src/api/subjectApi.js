import apiClient from './apiClient';

// Get all subjects
export const getSubjects = async () => {
  const response = await apiClient.get('/subjects');
  return Array.isArray(response.data) ? response.data : [];
};

// Add a subject
export const createSubject = async (subjectData) => {
  const response = await apiClient.post('/subjects', subjectData);
  return response.data;
};

// Delete a subject
export const deleteSubject = async (id) => {
  const response = await apiClient.delete(`/subjects/${id}`);
  return response.data;
};
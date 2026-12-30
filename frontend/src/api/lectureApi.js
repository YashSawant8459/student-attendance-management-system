import apiClient from './apiClient';

// Get all lectures
export const getLectures = async () => {
  const response = await apiClient.get('/lectures');
  return Array.isArray(response.data) ? response.data : [];
};

// Create a lecture
export const createLecture = async (lectureData) => {
  const response = await apiClient.post('/lectures', lectureData);
  return response.data;
};

// Delete a lecture
export const deleteLecture = async (id) => {
  const response = await apiClient.delete(`/lectures/${id}`);
  return response.data;
};
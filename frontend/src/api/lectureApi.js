
import axios from 'axios';

const API_URL = 'http://localhost:8080/api/lectures';

const apiClient = axios.create({
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Get all lectures
export const getLectures = async () => {
  const response = await apiClient.get(API_URL);
  return Array.isArray(response.data) ? response.data : [];
};

// Create a lecture
export const createLecture = async (lectureData) => {
  const response = await apiClient.post(API_URL, lectureData);
  return response.data;
};

// Delete a lecture
export const deleteLecture = async (id) => {
  const response = await apiClient.delete(`${API_URL}/${id}`);
  return response.data;
};


import apiClient from './apiClient';

export const createUser = async (userData) => {
  try {
    const response = await apiClient.post('/users', userData);
    return response.data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      'Unable to create user account.';

    throw new Error(message);
  }
};

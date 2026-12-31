import axios from 'axios';

const registrationClient = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL ||
    'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

export const registerUser = async (data) => {
  const response = await registrationClient.post('/auth/register', data);
  return response.data;
};
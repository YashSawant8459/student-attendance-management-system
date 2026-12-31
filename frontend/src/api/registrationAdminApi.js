import apiClient from './apiClient';

export const getPendingRegistrations = async () => {
  const response = await apiClient.get('/admin/registrations');
  return response.data;
};

export const approveRegistration = async (id) => {
  const response = await apiClient.put(
    `/admin/registrations/${id}/approve`
  );
  return response.data;
};

export const rejectRegistration = async (id) => {
  const response = await apiClient.put(
    `/admin/registrations/${id}/reject`
  );
  return response.data;
};
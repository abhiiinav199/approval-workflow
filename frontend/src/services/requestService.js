import axiosInstance from '../api/axiosInstance';

export const createRequest = async (requestData) => {
  const { data } = await axiosInstance.post('/requests', requestData);
  return data;
};

export const getRequests = async ({ status, type } = {}) => {
  const params = {};
  if (status) params.status = status;
  if (type) params.type = type;
  const { data } = await axiosInstance.get('/requests', { params });
  return data;
};

export const getRequestById = async (id) => {
  const { data } = await axiosInstance.get(`/requests/${id}`);
  return data;
};

export const updateRequestStatus = async (id, status) => {
  const { data } = await axiosInstance.put(`/requests/${id}/status`, { status });
  return data;
};

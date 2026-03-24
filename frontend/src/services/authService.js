import axiosInstance from '../api/axiosInstance';

export const loginUser = async (credentials) => {
  const { data } = await axiosInstance.post('/auth/login', credentials);
  return data; // { user, token }
};

export const registerUser = async (userData) => {
  const { data } = await axiosInstance.post('/auth/register', userData);
  return data;
};

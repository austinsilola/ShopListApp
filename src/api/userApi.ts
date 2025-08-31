import axios from 'axios';

const API_URL = 'http://localhost:3000/users';

export const registerUser = async (userData) => {
  const response = await axios.post(API_URL, userData);
  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await axios.get(API_URL, {
    params: {
      email: credentials.email,
      password: credentials.password,
    },
  });
  return response.data;
};

export const getUserProfile = async (userId) => {
  const response = await axios.get(`${API_URL}/${userId}`);
  return response.data;
};

export const updateUserProfile = async (userId, updatedData) => {
  const response = await axios.put(`${API_URL}/${userId}`, updatedData);
  return response.data;
};
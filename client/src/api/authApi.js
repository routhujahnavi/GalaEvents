import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5001/api' });

export const signup = async (userData) => {
  const response = await API.post('/auth/signup', userData);
  return response.data;
};

export const login = async (userData) => {
  const response = await API.post('/auth/login', userData);
  return response.data;
};

export const googleLogin = async (userData) => {
  const response = await API.post('/auth/google-login', userData);
  return response.data;
};

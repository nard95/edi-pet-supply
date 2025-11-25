import axios from './axios';

export const authAPI = {
  login: (credentials) => axios.post('/login', credentials),
  register: (data) => axios.post('/register', data),
  logout: () => axios.post('/logout'),
  me: () => axios.get('/me'),
};
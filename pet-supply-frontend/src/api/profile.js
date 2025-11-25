import axios from './axios';

export const profileAPI = {
  get: () => axios.get('/profile'),
  update: (data) => axios.put('/profile', data),
  changePassword: (data) => axios.put('/profile/password', data),
};
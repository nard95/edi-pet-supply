import axios from './axios';

export const usersAPI = {
  getAll: (params) => axios.get('/users', { params }),
  getById: (id) => axios.get(`/users/${id}`),
  getStatistics: () => axios.get('/users/statistics'),
  updateRole: (id, role) => axios.put(`/users/${id}/role`, { role }),
  toggleStatus: (id) => axios.put(`/users/${id}/toggle-status`),
};
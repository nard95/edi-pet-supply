import axios from './axios';

export const ordersAPI = {
  getAll: (params) => axios.get('/orders', { params }),
  getById: (id) => axios.get(`/orders/${id}`),
  create: (data) => axios.post('/orders', data),
  updateStatus: (id, status) => axios.put(`/orders/${id}/status`, { status }),
  
  // ✅ ADD THIS METHOD
  cancel: (id, reason) => axios.post(`/orders/${id}/cancel`, { reason }),
};
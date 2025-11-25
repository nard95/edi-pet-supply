import axios from './axios';

export const categoriesAPI = {
  getAll: (params) => axios.get('/categories', { params }),
  getById: (id) => axios.get(`/categories/${id}`),
  
  create: (data) => axios.post('/categories', data, {
    headers: { 
      'Content-Type': 'multipart/form-data' 
    }
  }),
  
  // ✅ FIXED - Add _method parameter
  update: (id, data) => {
    if (data instanceof FormData) {
      // FormData already has _method appended in CategoriesManagement.jsx
      return axios.post(`/categories/${id}`, data, {
        headers: { 
          'Content-Type': 'multipart/form-data' 
        }
      });
    }
    return axios.put(`/categories/${id}`, data);
  },
  
  delete: (id) => axios.delete(`/categories/${id}`),
};
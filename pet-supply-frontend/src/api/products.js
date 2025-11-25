import axios from './axios';

export const productsAPI = {
  getAll: (params) => axios.get('/products', { params }),
  getById: (id) => axios.get(`/products/${id}`),
  
  // ✅ Handle FormData for file upload
  create: (data) => axios.post('/products', data, {
    headers: { 
      'Content-Type': 'multipart/form-data' 
    }
  }),
  
  // ✅ Handle FormData for file upload
  update: (id, data) => {
    if (data instanceof FormData) {
      return axios.post(`/products/${id}`, data, {
        headers: { 
          'Content-Type': 'multipart/form-data' 
        }
      });
    }
    return axios.put(`/products/${id}`, data);
  },
  
  delete: (id) => axios.delete(`/products/${id}`),
  getLowStock: () => axios.get('/products/low-stock'),
};
import axios from './axios';

export const analyticsAPI = {
  getDashboard: (params) => axios.get('/analytics/dashboard', { params }),
  getSalesChart: (params) => axios.get('/analytics/sales-chart', { params }),
  getTopProducts: (params) => axios.get('/analytics/top-products', { params }),
  getRevenueByCategory: (params) => 
    axios.get('/analytics/revenue-by-category', { params }),
  getOrderStatus: () => axios.get('/analytics/order-status'),
};
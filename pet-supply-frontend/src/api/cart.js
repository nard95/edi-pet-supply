import axios from './axios';

export const cartAPI = {
  get: () => axios.get('/cart'),
  addItem: (productId, quantity) => 
    axios.post('/cart/items', { product_id: productId, quantity }),
  updateItem: (itemId, quantity) => 
    axios.put(`/cart/items/${itemId}`, { quantity }),
  removeItem: (itemId) => axios.delete(`/cart/items/${itemId}`),
  clear: () => axios.delete('/cart/clear'),
};
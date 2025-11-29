import api from '../config/api';

export const orderService = {
  createOrder: async () => {
    const response = await api.post('/orders/create');
    return response.data;
  },

  getUserOrders: async () => {
    const response = await api.get('/orders');
    return response.data;
  },

  getOrderById: async (id) => {
    const response = await api.get(`/orders/${id}`);
    return response.data;
  },
};

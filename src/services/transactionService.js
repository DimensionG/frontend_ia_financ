import api from './api';

export const transactionService = {
  // Crear transacción
  create: async (transactionData) => {
    const response = await api.post('/transactions', transactionData);
    return response.data;
  },

  // Obtener transacciones
  getTransactions: async (filters = {}) => {
    const params = new URLSearchParams();
    Object.keys(filters).forEach(key => {
      if (filters[key]) params.append(key, filters[key]);
    });
    
    const response = await api.get(`/transactions?${params}`);
    return response.data;
  },

  // Obtener resumen financiero
  getSummary: async (startDate, endDate) => {
    const params = new URLSearchParams();
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);
    
    const response = await api.get(`/transactions/summary?${params}`);
    return response.data;
  },

  // Actualizar transacción
  update: async (id, updateData) => {
    const response = await api.put(`/transactions/${id}`, updateData);
    return response.data;
  },

  // Eliminar transacción
  delete: async (id) => {
    const response = await api.delete(`/transactions/${id}`);
    return response.data;
  }
};
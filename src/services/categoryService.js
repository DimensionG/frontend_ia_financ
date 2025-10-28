import api from './api';

export const categoryService = {
  // Obtener todas las categorías
  getCategories: async () => {
    const response = await api.get('/categories');
    return response.data;
  }
};
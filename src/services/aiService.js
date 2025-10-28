import api from './api';

export const aiService = {
  // Análisis financiero con IA
  getAnalysis: async () => {
    const response = await api.get('/ai/analysis');
    return response.data;
  },

  // Predicción de gastos
  getPrediction: async () => {
    const response = await api.get('/ai/prediction');
    return response.data;
  },

  // Consejos financieros
  getTips: async () => {
    const response = await api.get('/ai/tips');
    return response.data;
  }
};
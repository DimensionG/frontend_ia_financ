import React, { useState } from 'react';
import { aiService } from '../services/aiService';

const AIAnalysis = () => {
  const [analysis, setAnalysis] = useState('');
  const [prediction, setPrediction] = useState('');
  const [tips, setTips] = useState('');
  const [loading, setLoading] = useState({
    analysis: false,
    prediction: false,
    tips: false
  });

  const handleAnalysis = async () => {
    setLoading(prev => ({ ...prev, analysis: true }));
    try {
      const response = await aiService.getAnalysis();
      setAnalysis(response.analysis);
    } catch (error) {
      setAnalysis('Error al generar el análisis. Intenta de nuevo.');
    } finally {
      setLoading(prev => ({ ...prev, analysis: false }));
    }
  };

  const handlePrediction = async () => {
    setLoading(prev => ({ ...prev, prediction: true }));
    try {
      const response = await aiService.getPrediction();
      setPrediction(response.prediction);
    } catch (error) {
      setPrediction('Error al generar la predicción. Intenta de nuevo.');
    } finally {
      setLoading(prev => ({ ...prev, prediction: false }));
    }
  };

  const handleTips = async () => {
    setLoading(prev => ({ ...prev, tips: true }));
    try {
      const response = await aiService.getTips();
      setTips(response.tips);
    } catch (error) {
      setTips('Error al generar consejos. Intenta de nuevo.');
    } finally {
      setLoading(prev => ({ ...prev, tips: false }));
    }
  };

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-900">🤖 Asistente de IA</h3>
      
      {/* Análisis de Gastos */}
      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-lg font-medium">📊 Análisis de Gastos</h4>
          <button
            onClick={handleAnalysis}
            disabled={loading.analysis}
            className="btn-primary text-sm"
          >
            {loading.analysis ? 'Analizando...' : 'Generar Análisis'}
          </button>
        </div>
        {analysis && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-gray-700 whitespace-pre-line">{analysis}</p>
          </div>
        )}
      </div>

      {/* Predicción de Gastos */}
      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-lg font-medium">🔮 Predicción Futura</h4>
          <button
            onClick={handlePrediction}
            disabled={loading.prediction}
            className="btn-primary text-sm"
          >
            {loading.prediction ? 'Prediciendo...' : 'Generar Predicción'}
          </button>
        </div>
        {prediction && (
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <p className="text-gray-700 whitespace-pre-line">{prediction}</p>
          </div>
        )}
      </div>

      {/* Consejos Personalizados */}
      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-lg font-medium">💡 Consejos Financieros</h4>
          <button
            onClick={handleTips}
            disabled={loading.tips}
            className="btn-primary text-sm"
          >
            {loading.tips ? 'Generando...' : 'Obtener Consejos'}
          </button>
        </div>
        {tips && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-gray-700 whitespace-pre-line">{tips}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIAnalysis;
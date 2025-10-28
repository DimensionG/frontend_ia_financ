import React, { useState, useEffect } from 'react';
import AddTransaction from '../components/AddTransaction';
import FinancialSummary from '../components/FinancialSummary';
import FinanceCharts from '../components/Charts/FinanceCharts';
import AIAnalysis from '../components/AIAnalysis';
import TransactionList from '../components/TransactionList';
import { transactionService } from '../services/transactionService';

const Dashboard = () => {
  const [summary, setSummary] = useState({ totals: {}, summary: [] });
  const [loading, setLoading] = useState(true);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    loadSummary();
  }, [refreshTrigger]);

  const loadSummary = async () => {
    try {
      const response = await transactionService.getSummary();
      setSummary(response);
    } catch (error) {
      console.error('Error cargando resumen:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTransactionAdded = () => {
    setRefreshTrigger(prev => prev + 1); // Forzar recarga de datos
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-lg">Cargando datos financieros...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Encabezado */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard de Finanzas</h1>
        <p className="text-gray-600">Gestiona tus ingresos y gastos con inteligencia artificial</p>
      </div>

      {/* Resumen Financiero */}
      <FinancialSummary summary={summary.totals} />

      {/* Gráficas */}
      <FinanceCharts summaryData={summary} />

      {/* Agregar Transacción y Análisis con IA */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <AddTransaction onTransactionAdded={handleTransactionAdded} />
        <AIAnalysis />
      </div>

      {/* Lista de Transacciones */}
      <TransactionList refresh={refreshTrigger} />
    </div>
  );
};

export default Dashboard;
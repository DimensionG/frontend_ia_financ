import React from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
} from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';

// Registrar componentes de Chart.js
ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

const FinanceCharts = ({ summaryData }) => {
  // Datos para gráfica de doughnut (gastos por categoría)
  const expenseData = {
    labels: summaryData?.summary
      ?.filter(item => item.type === 'expense')
      .map(item => item.category) || [],
    datasets: [
      {
        data: summaryData?.summary
          ?.filter(item => item.type === 'expense')
          .map(item => parseFloat(item.total)) || [],
        backgroundColor: [
          '#EF4444', '#F59E0B', '#8B5CF6', '#EC4899', 
          '#06B6D4', '#F97316', '#84CC16', '#6366F1'
        ],
        borderWidth: 2,
        borderColor: '#fff'
      }
    ]
  };

  const doughnutOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom'
      },
      title: {
        display: true,
        text: 'Distribución de Gastos'
      }
    }
  };

  // Datos para gráfica de barras (ingresos vs gastos)
  const barData = {
    labels: ['Ingresos vs Gastos'],
    datasets: [
      {
        label: 'Ingresos',
        data: [summaryData?.totals?.income || 0],
        backgroundColor: '#10B981'
      },
      {
        label: 'Gastos',
        data: [summaryData?.totals?.expenses || 0],
        backgroundColor: '#EF4444'
      }
    ]
  };

  const barOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top'
      },
      title: {
        display: true,
        text: 'Ingresos vs Gastos'
      }
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Gráfica de Doughnut - Gastos por categoría */}
      <div className="card">
        <Doughnut data={expenseData} options={doughnutOptions} />
      </div>

      {/* Gráfica de Barras - Ingresos vs Gastos */}
      <div className="card">
        <Bar data={barData} options={barOptions} />
      </div>
    </div>
  );
};

export default FinanceCharts;
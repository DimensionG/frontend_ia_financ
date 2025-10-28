import React from 'react';

const FinancialSummary = ({ summary }) => {
  const { income, expenses, balance } = summary;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Ingresos */}
      <div className="card text-center">
        <div className="text-green-600 mb-2">
          <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v1m0 6v1m0-1v1" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-700">Ingresos</h3>
        <p className="text-2xl font-bold text-green-600">${income?.toFixed(2) || '0.00'}</p>
      </div>

      {/* Gastos */}
      <div className="card text-center">
        <div className="text-red-600 mb-2">
          <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v1m0 6v1m0-1v1" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-700">Gastos</h3>
        <p className="text-2xl font-bold text-red-600">${expenses?.toFixed(2) || '0.00'}</p>
      </div>

      {/* Balance */}
      <div className="card text-center">
        <div className={`mb-2 ${balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
          <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-700">Balance</h3>
        <p className={`text-2xl font-bold ${balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
          ${balance?.toFixed(2) || '0.00'}
        </p>
      </div>
    </div>
  );
};

export default FinancialSummary;
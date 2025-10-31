// src/pages/company/CompanyDashboard.tsx

import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Transaction } from '../../types';

const MOCK_COMPANY_TRANSACTIONS: Transaction[] = [
  {
    id: 't1',
    creditId: 'c3',
    buyerId: 'company-abc',
    sellerId: 'user-001',
    amount: 50,
    totalPrice: 4500,
    transactionDate: '2025-10-30T10:00:00Z',
  },
  {
    id: 't2',
    creditId: 'c1',
    buyerId: 'company-abc',
    sellerId: 'user-002',
    amount: 50,
    totalPrice: 4000,
    transactionDate: '2025-10-28T14:30:00Z',
  },
];

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

export const CompanyDashboard: React.FC = () => {
  const { user } = useAuth();

  const totalCreditsCompensated = MOCK_COMPANY_TRANSACTIONS.reduce((sum, tx) => sum + tx.amount, 0);
  const totalInvested = MOCK_COMPANY_TRANSACTIONS.reduce((sum, tx) => sum + tx.totalPrice, 0);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">
        Painel da Empresa: {user?.name}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
          <h3 className="text-sm font-medium text-gray-500 uppercase">Total Compensado (tCO2e)</h3>
          <p className="mt-1 text-3xl font-semibold text-gray-900">{totalCreditsCompensated}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-sm font-medium text-gray-500 uppercase">Total Investido (R$)</h3>
          <p className="mt-1 text-3xl font-semibold text-gray-900">{formatCurrency(totalInvested)}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-sm font-medium text-gray-500 uppercase">Certificados Emitidos</h3>
          <p className="mt-1 text-3xl font-semibold text-gray-900">{MOCK_COMPANY_TRANSACTIONS.length}</p>
        </div>
      </div>

      <div>
        <Link
          to="/empresa/marketplace"
          className="px-6 py-3 bg-green-600 text-white font-medium rounded-lg shadow hover:bg-green-700 transition-colors"
        >
          Acessar Marketplace
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <h3 className="text-lg font-medium text-gray-900 p-6 border-b border-gray-200">
          Histórico de Compras Recentes
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Produtor</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Qtd. (tCO2e)</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Valor Total</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {MOCK_COMPANY_TRANSACTIONS.map((tx) => (
                <tr key={tx.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{formatDate(tx.transactionDate)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">Produtor ID: {tx.sellerId}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{tx.amount}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">{formatCurrency(tx.totalPrice)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
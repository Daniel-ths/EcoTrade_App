// src/pages/producer/ProducerDashboard.tsx

import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Transaction, CarbonCredit, CreditStatus } from '../../types';

// --- DADOS MOCADOS (SIMULAÇÃO) ---
// Em um app real, estes dados viriam da API (React Query)

const MOCK_CREDITS: CarbonCredit[] = [
  {
    id: 'c1',
    producerId: 'user-001',
    origin: 'Fazenda Rio Verde - Reflorestamento',
    generationDate: '2025-01-15T00:00:00Z',
    initialAmount: 200,
    availableAmount: 150,
    pricePerCredit: 80,
    status: 'APPROVED',
  },
  {
    id: 'c2',
    producerId: 'user-001',
    origin: 'Projeto Eólico Vento Bom',
    generationDate: '2025-05-20T00:00:00Z',
    initialAmount: 300,
    availableAmount: 300,
    pricePerCredit: 75,
    status: 'PENDING', // Aguardando validação do Admin
  },
  {
    id: 'c3',
    producerId: 'user-001',
    origin: 'Sítio Água Limpa',
    generationDate: '2024-11-10T00:00:00Z',
    initialAmount: 50,
    availableAmount: 0,
    pricePerCredit: 90,
    status: 'SOLD',
  },
];

const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 't1',
    creditId: 'c3',
    buyerId: 'company-abc',
    sellerId: 'user-001',
    amount: 50,
    totalPrice: 4500, // 50 * 90
    transactionDate: '2025-10-30T10:00:00Z',
  },
  {
    id: 't2',
    creditId: 'c1',
    buyerId: 'company-xyz',
    sellerId: 'user-001',
    amount: 50,
    totalPrice: 4000, // 50 * 80
    transactionDate: '2025-10-28T14:30:00Z',
  },
];
// -------------------------------------

// Funções utilitárias (em um app real, iriam para /lib/formatters.ts)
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

export const ProducerDashboard: React.FC = () => {
  const { user } = useAuth();

  // Processando os dados mocados para os cards
  const saldoDisponivel = MOCK_CREDITS
    .filter(c => c.status === 'APPROVED')
    .reduce((sum, c) => sum + c.availableAmount, 0);
    
  const emValidacao = MOCK_CREDITS
    .filter(c => c.status === 'PENDING')
    .reduce((sum, c) => sum + c.initialAmount, 0);
  
  const totalVendido = MOCK_TRANSACTIONS
    .reduce((sum, t) => sum + t.totalPrice, 0);

  return (
    <div className="space-y-6">
      {/* 1. Cabeçalho de Boas-vindas */}
      <h1 className="text-3xl font-bold text-gray-900">
        Bem-vindo, {user?.name.split(' ')[0]}!
      </h1>

      {/* 2. Cards de Métricas (Requisito 4 - Saldo) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
          <h3 className="text-sm font-medium text-gray-500 uppercase">Saldo Disponível (tCO2e)</h3>
          <p className="mt-1 text-3xl font-semibold text-gray-900">{saldoDisponivel}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-500">
          <h3 className="text-sm font-medium text-gray-500 uppercase">Créditos em Validação</h3>
          <p className="mt-1 text-3xl font-semibold text-gray-900">{emValidacao}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-sm font-medium text-gray-500 uppercase">Total Vendido (R$)</h3>
          <p className="mt-1 text-3xl font-semibold text-gray-900">{formatCurrency(totalVendido)}</p>
        </div>
      </div>

      {/* 3. Ações Rápidas (Requisito 2 - Registro) */}
      <div className="flex gap-4">
        <Link
          to="/produtor/registrar-creditos" // (Esta rota ainda precisa ser criada)
          className="px-6 py-3 bg-green-600 text-white font-medium rounded-lg shadow hover:bg-green-700 transition-colors"
        >
          Registrar Novos Créditos
        </Link>
        <Link
          to="/produtor/meus-creditos" // (Esta rota ainda precisa ser criada)
          className="px-6 py-3 bg-white text-gray-700 font-medium rounded-lg shadow border border-gray-300 hover:bg-gray-50 transition-colors"
        >
          Ver Meus Créditos
        </Link>
      </div>

      {/* 4. Tabela de Transações Recentes (Requisito 4 - Transações) */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <h3 className="text-lg font-medium text-gray-900 p-6 border-b border-gray-200">
          Transações Recentes
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Comprador</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Qtd. (tCO2e)</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Valor Total</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {MOCK_TRANSACTIONS.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-4 text-center text-gray-500">
                    Nenhuma transação registrada ainda.
                  </td>
                </tr>
              ) : (
                MOCK_TRANSACTIONS.map((tx) => (
                  <tr key={tx.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{formatDate(tx.transactionDate)}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">Comprador ID: {tx.buyerId}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{tx.amount}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">{formatCurrency(tx.totalPrice)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
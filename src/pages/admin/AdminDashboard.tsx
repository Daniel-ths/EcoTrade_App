// src/pages/admin/AdminDashboard.tsx

import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { CarbonCredit, User } from '../../types';

const MOCK_PENDING_CREDITS: CarbonCredit[] = [
  {
    id: 'c2',
    producerId: 'user-001',
    origin: 'Projeto Eólico Vento Bom',
    generationDate: '2025-05-20T00:00:00Z',
    initialAmount: 300,
    availableAmount: 300,
    pricePerCredit: 75,
    status: 'PENDING',
  },
  {
    id: 'c6',
    producerId: 'user-005',
    origin: 'Recuperação Mata Ciliar Rio Claro',
    generationDate: '2025-06-01T00:00:00Z',
    initialAmount: 100,
    availableAmount: 100,
    pricePerCredit: 90,
    status: 'PENDING',
  },
];

const MOCK_RECENT_USERS: User[] = [
    { id: 'user-005', name: 'Fazenda Nova Esperança', email: 'contato@fne.com', role: 'PRODUCER', createdAt: '2025-10-30T10:00:00Z' },
    { id: 'company-b', name: 'Varejo Tech S/A', email: 'compras@varejotech.com', role: 'COMPANY', createdAt: '2025-10-29T15:00:00Z' },
];

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

export const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  
  const totalPendingCredits = MOCK_PENDING_CREDITS.reduce((sum, c) => sum + c.initialAmount, 0);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">
        Painel do Administrador
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-500">
          <h3 className="text-sm font-medium text-gray-500 uppercase">Créditos Pendentes (tCO2e)</h3>
          <p className="mt-1 text-3xl font-semibold text-gray-900">{totalPendingCredits}</p>
          <Link to="/admin/validacao" className="text-sm font-medium text-green-600 hover:text-green-500">
            Revisar agora &rarr;
          </Link>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-sm font-medium text-gray-500 uppercase">Novos Usuários (Últ. 7d)</h3>
          <p className="mt-1 text-3xl font-semibold text-gray-900">{MOCK_RECENT_USERS.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-sm font-medium text-gray-500 uppercase">Transações na Plataforma</h3>
          <p className="mt-1 text-3xl font-semibold text-gray-900">12</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <h3 className="text-lg font-medium text-gray-900 p-6 border-b border-gray-200">
          Novos Usuários Pendentes de Aprovação
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data Cadastro</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nome / Razão Social</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Perfil</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {MOCK_RECENT_USERS.map((u) => (
                <tr key={u.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{formatDate(u.createdAt)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{u.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{u.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      u.role === 'PRODUCER' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
                    }`}>
                      {u.role === 'PRODUCER' ? 'Produtor' : 'Empresa'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <a href="#" className="text-green-600 hover:text-green-900">Revisar</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
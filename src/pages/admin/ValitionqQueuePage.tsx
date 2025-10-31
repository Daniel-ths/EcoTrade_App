// src/pages/admin/ValidationQueuePage.tsx

import React, { useState } from 'react';
import { CarbonCredit } from '../../types';

const MOCK_PENDING_CREDITS_LIST: CarbonCredit[] = [
  {
    id: 'c2',
    producerId: 'user-001',
    origin: 'Projeto Eólico Vento Bom',
    generationDate: '2025-05-20T00:00:00Z',
    initialAmount: 300,
    availableAmount: 300,
    pricePerCredit: 75,
    status: 'PENDING',
    validationReportUrl: 'simulado/laudo-vento-bom.pdf',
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
    validationReportUrl: 'simulado/relatorio-rio-claro.pdf',
  },
  {
    id: 'c7',
    producerId: 'user-001',
    origin: 'Projeto Biogás Fazenda Velha',
    generationDate: '2025-06-05T00:00:00Z',
    initialAmount: 50,
    availableAmount: 50,
    pricePerCredit: 82,
    status: 'PENDING',
    validationReportUrl: 'simulado/biogas-fv.pdf',
  },
];

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

export const ValidationQueuePage: React.FC = () => {
  const [credits, setCredits] = useState(MOCK_PENDING_CREDITS_LIST);

  const handleDecision = (id: string, decision: 'approve' | 'reject') => {
    
    if (decision === 'reject') {
      prompt('Por favor, insira o motivo da rejeição:');
    }
    
    setCredits(prevCredits => prevCredits.filter(c => c.id !== id));
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">
        Fila de Validação de Créditos
      </h1>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data Registro</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Produtor</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Origem</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Qtd. (tCO2e)</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Laudo</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {credits.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-4 text-center text-gray-500">
                    Nenhum crédito aguardando validação.
                  </td>
                </tr>
              ) : (
                credits.map((c) => (
                  <tr key={c.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{formatDate(new Date().toISOString())}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{c.producerId}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{c.origin}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{c.initialAmount}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <a 
                        href={`/${c.validationReportUrl}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 underline"
                      >
                        Abrir Laudo
                      </a>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                      <button 
                        onClick={() => handleDecision(c.id, 'approve')}
                        className="px-3 py-1 bg-green-100 text-green-700 rounded-full hover:bg-green-200 text-xs"
                      >
                        Aprovar
                      </button>
                      <button 
                        onClick={() => handleDecision(c.id, 'reject')}
                        className="px-3 py-1 bg-red-100 text-red-700 rounded-full hover:bg-red-200 text-xs"
                      >
                        Rejeitar
                      </button>
                    </td>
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
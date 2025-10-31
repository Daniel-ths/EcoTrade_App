// src/pages/company/MarketplacePage.tsx

import React, { useState } from 'react';
import { CarbonCredit } from '../../types';

const MOCK_AVAILABLE_CREDITS: CarbonCredit[] = [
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
    id: 'c4',
    producerId: 'user-003',
    origin: 'Sítio Boa Esperança - Energia Solar',
    generationDate: '2025-03-10T00:00:00Z',
    initialAmount: 500,
    availableAmount: 500,
    pricePerCredit: 85,
    status: 'APPROVED',
  },
  {
    id: 'c5',
    producerId: 'user-004',
    origin: 'Projeto Biogás Serra Azul',
    generationDate: '2025-02-01T00:00:00Z',
    initialAmount: 1000,
    availableAmount: 800,
    pricePerCredit: 78,
    status: 'APPROVED',
  },
];

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

const CreditCard: React.FC<{ credit: CarbonCredit }> = ({ credit }) => {
  const [amountToBuy, setAmountToBuy] = useState(1);
  const maxAmount = credit.availableAmount;

  const handleBuy = () => {
    alert(`Simulação de compra:\n${amountToBuy} créditos de ${credit.origin}\nTotal: ${formatCurrency(amountToBuy * credit.pricePerCredit)}`);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
      <div className="p-6 flex-grow">
        <h3 className="text-lg font-semibold text-gray-900">{credit.origin}</h3>
        <p className="text-sm text-gray-500">Produtor ID: {credit.producerId}</p>

        <div className="mt-4 flex justify-between items-baseline">
          <span className="text-2xl font-bold text-green-600">{formatCurrency(credit.pricePerCredit)}</span>
          <span className="text-sm text-gray-600">/ tCO2e</span>
        </div>
        <p className="mt-1 text-sm text-gray-600">
          {credit.availableAmount} créditos disponíveis
        </p>
      </div>
      
      <div className="bg-gray-50 p-4 border-t border-gray-200">
        <div className="flex items-center gap-2">
          <input
            type="number"
            min="1"
            max={maxAmount}
            value={amountToBuy}
            onChange={(e) => setAmountToBuy(Math.min(maxAmount, Number(e.target.value)))}
            className="w-20 px-2 py-1 border border-gray-300 rounded-md shadow-sm text-sm"
          />
          <button
            onClick={handleBuy}
            className="flex-1 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-md shadow hover:bg-green-700"
          >
            Comprar
          </button>
        </div>
      </div>
    </div>
  );
};

export const MarketplacePage: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">
        Marketplace de Créditos
      </h1>

      <div className="bg-white p-4 rounded-lg shadow-sm sticky top-0 z-10">
        <div className="flex gap-4">
          <input 
            type="text" 
            placeholder="Buscar por projeto..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm"
          />
          <select className="px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-white">
            <option>Região</option>
            <option>Sudeste</option>
            <option>Norte</option>
          </select>
          <select className="px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-white">
            <option>Preço (Menor)</option>
            <option>Preço (Maior)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_AVAILABLE_CREDITS.map(credit => (
          <CreditCard key={credit.id} credit={credit} />
        ))}
      </div>
    </div>
  );
};
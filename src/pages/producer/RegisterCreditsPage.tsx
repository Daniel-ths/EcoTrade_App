// src/pages/producer/RegisterCreditsPage.tsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Ícone para Upload
const UploadIcon = () => (
  <svg className="w-12 h-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);


export const RegisterCreditsPage: React.FC = () => {
  const [origin, setOrigin] = useState('');
  const [amount, setAmount] = useState('');
  const [generationDate, setGenerationDate] = useState('');
  const [pricePerCredit, setPricePerCredit] = useState('');
  const [fileName, setFileName] = useState(''); // Apenas para feedback visual
  
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    } else {
      setFileName('');
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setIsLoading(true);

    // 1. Validação Simples
    if (!origin || !amount || !generationDate || !pricePerCredit || !fileName) {
      setError('Todos os campos, incluindo o laudo, são obrigatórios.');
      setIsLoading(false);
      return;
    }

    const numericAmount = parseFloat(amount);
    const numericPrice = parseFloat(pricePerCredit);

    if (isNaN(numericAmount) || numericAmount <= 0) {
      setError('A quantidade de créditos deve ser um número positivo.');
      setIsLoading(false);
      return;
    }
    if (isNaN(numericPrice) || numericPrice <= 0) {
      setError('O preço por crédito deve ser um número positivo.');
      setIsLoading(false);
      return;
    }
    
    // 2. Simulação de Envio de API (com upload)
    console.log('Enviando para validação:', {
      origin,
      amount: numericAmount,
      generationDate,
      pricePerCredit: numericPrice,
      laudo: fileName,
    });
    
    // Simula o tempo da rede
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // 3. Resultado
    setIsLoading(false);
    setSuccess('Créditos registrados com sucesso! Aguardando validação do administrador.');

    // Limpa o formulário e redireciona após 3 segundos
    setTimeout(() => {
      navigate('/produtor/dashboard');
    }, 3000);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        Registrar Novos Créditos de Carbono
      </h1>
      
      <form 
        className="bg-white p-8 rounded-lg shadow-md space-y-6"
        onSubmit={handleSubmit}
      >
        
        {/* Seção 1: Detalhes do Crédito */}
        <div>
          <h3 className="text-lg font-medium leading-6 text-gray-900">1. Detalhes do Lote</h3>
          <p className="mt-1 text-sm text-gray-500">
            Forneça as informações sobre a origem e geração dos créditos.
          </p>
        </div>
        
        <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
          <div className="sm:col-span-6">
            <label htmlFor="origin" className="block text-sm font-medium text-gray-700">
              Origem / Projeto
            </label>
            <input
              type="text"
              name="origin"
              id="origin"
              placeholder="Ex: Fazenda Rio Verde - Projeto de Reflorestamento"
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-green-500 focus:border-green-500"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="amount" className="block text-sm font-medium text-gray-700">
              Quantidade (tCO2e)
            </label>
            <input
              type="number"
              name="amount"
              id="amount"
              min="1"
              placeholder="Ex: 150"
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-green-500 focus:border-green-500"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="price" className="block text-sm font-medium text-gray-700">
              Preço por Crédito (R$)
            </label>
            <input
              type="number"
              name="price"
              id="price"
              min="0.01"
              step="0.01"
              placeholder="Ex: 80.00"
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-green-500 focus:border-green-500"
              value={pricePerCredit}
              onChange={(e) => setPricePerCredit(e.target.value)}
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="generationDate" className="block text-sm font-medium text-gray-700">
              Data de Geração
            </label>
            <input
              type="date"
              name="generationDate"
              id="generationDate"
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-green-500 focus:border-green-500"
              value={generationDate}
              onChange={(e) => setGenerationDate(e.target.value)}
            />
          </div>
        </div>

        {/* Seção 2: Validação */}
        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-lg font-medium leading-6 text-gray-900">2. Validação</h3>
          <p className="mt-1 text-sm text-gray-500">
            Anexe o laudo ou relatório de verificação para análise do administrador.
          </p>

          <div className="mt-4">
            <label className="flex justify-center w-full h-32 px-6 transition bg-white border-2 border-gray-300 border-dashed rounded-md appearance-none cursor-pointer hover:border-gray-400 focus:outline-none">
              <span className="flex items-center space-x-2">
                <UploadIcon />
                <span className="font-medium text-gray-600">
                  {fileName ? (
                    <span className="text-green-600">{fileName}</span>
                  ) : (
                    <>
                      Clique para anexar um arquivo
                      <span className="text-blue-600 underline ml-1">ou arraste</span>
                    </>
                  )}
                </span>
              </span>
              <input 
                type="file" 
                name="file_upload" 
                className="hidden" 
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
              />
            </label>
          </div>
        </div>

        {/* Seção 3: Ações e Mensagens */}
        <div className="border-t border-gray-200 pt-5">
          {/* Mensagens de Feedback */}
          {error && (
            <div className="p-3 mb-4 bg-red-100 border border-red-300 text-red-700 rounded-md">
              {error}
            </div>
          )}
          {success && (
            <div className="p-3 mb-4 bg-green-100 border border-green-300 text-green-700 rounded-md">
              {success}
            </div>
          )}
          
          <div className="flex justify-end">
            <button
              type="button"
              className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50"
              onClick={() => navigate('/produtor/dashboard')}
              disabled={isLoading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 disabled:bg-gray-400"
              disabled={isLoading}
            >
              {isLoading ? 'Enviando...' : 'Enviar para Validação'}
            </button>
          </div>
        </div>

      </form>
    </div>
  );
};
// src/pages/auth/LoginPage.tsx

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

// Ícone simples para o logo (pode ser substituído por um SVG ou <img>)
const LogoPlaceholder = () => (
  <svg className="w-16 h-16 text-green-600 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.105 0 2 .895 2 2s-.895 2-2 2-2-.895-2-2 .895-2 2-2zm0 12c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z" />
  </svg>
);


export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  // O 'useNavigate' será usado para redirecionar o usuário após o login
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    // --- LÓGICA DE LOGIN (SIMULAÇÃO) ---
    // Em um app real, aqui você chamaria sua API de autenticação
    console.log('Tentativa de login com:', { email, password });

    if (!email || !password) {
      setError('Por favor, preencha todos os campos.');
      return;
    }
    
    // Simulação de sucesso:
    // 1. Chamar a API
    // 2. Salvar o token/usuário no estado global (Zustand/Context)
    // 3. Redirecionar para o dashboard
    
    // Como estamos usando o 'useAuth' mockado por enquanto,
    // vamos apenas simular o redirecionamento.
    // O 'DashboardRedirect' (que criamos no passo anterior)
    // vai pegar o usuário mockado e direcioná-lo corretamente.
    navigate('/');
    
    // Simulação de erro (exemplo):
    // if (apiResponse.error) {
    //   setError('Email ou senha inválidos.');
    // }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        
        {/* Cabeçalho com Logo e Título */}
        <div>
          <LogoPlaceholder />
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Acesse sua conta EcoTrade
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Ou{' '}
            <Link to="/cadastro" className="font-medium text-green-600 hover:text-green-500">
              crie sua conta gratuitamente
            </Link>
          </p>
        </div>
        
        {/* Formulário de Login */}
        <form className="mt-8 space-y-6 bg-white p-8 shadow-lg rounded-lg" onSubmit={handleSubmit}>
          {/* Alerta de Erro */}
          {error && (
            <div className="p-3 bg-red-100 border border-red-300 text-red-700 rounded-md">
              {error}
            </div>
          )}

          <div className="rounded-md shadow-sm -space-y-px">
            {/* Campo Email */}
            <div>
              <label htmlFor="email-address" className="sr-only">Email</label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-green-500 focus:border-green-500 focus:z-10 sm:text-sm"
                placeholder="Seu email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            {/* Campo Senha */}
            <div>
              <label htmlFor="password" className="sr-only">Senha</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-green-500 focus:border-green-500 focus:z-10 sm:text-sm"
                placeholder="Sua senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {/* Link "Esqueceu a senha?" */}
          <div className="flex items-center justify-end">
            <div className="text-sm">
              <a href="#" className="font-medium text-green-600 hover:text-green-500">
                Esqueceu sua senha?
              </a>
            </div>
          </div>

          {/* Botão de Submit */}
          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              Entrar
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
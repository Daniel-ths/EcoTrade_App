// src/components/layout/AppLayout.tsx

import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

// Placeholder de um Navbar simples com Tailwind
const Navbar = () => {
  const { user } = useAuth();
  return (
    <nav className="bg-white shadow-md h-16 flex items-center justify-between px-8">
      <div className="text-xl font-bold text-green-700">EcoTrade</div>
      <div className="flex items-center gap-4">
        <span className="text-gray-600">Olá, {user?.name.split(' ')[0]}</span>
        <div className="w-10 h-10 bg-gray-300 rounded-full" />
      </div>
    </nav>
  );
};

// Placeholder de um Sidebar simples com Tailwind
// (Em um app real, os links mudariam com base no user.role)
const Sidebar = () => (
  <aside className="bg-gray-800 text-white w-64 p-4 flex-shrink-0">
    <nav className="flex flex-col gap-2">
      <NavLink 
        to="/dashboard" 
        className={({ isActive }) => `p-2 rounded ${isActive ? 'bg-green-600' : 'hover:bg-gray-700'}`}
      >
        Dashboard
      </NavLink>
      {/* Links condicionais podem ser adicionados aqui */}
    </nav>
  </aside>
);


/**
 * Layout principal da aplicação para usuários logados.
 */
export const AppLayout = () => {
  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-6 bg-gray-50">
          {/* Onde as páginas aninhadas (filhas) serão renderizadas */}
          <Outlet /> 
        </main>
      </div>
    </div>
  );
};
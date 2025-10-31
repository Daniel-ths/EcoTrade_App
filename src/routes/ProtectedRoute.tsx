// src/routes/ProtectedRoute.tsx

import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { UserRole } from '../types';

interface ProtectedRouteProps {
  children: React.ReactElement;
  allowedRoles: UserRole[]; // Quais perfis podem acessar
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    // Idealmente, mostrar um "Spinner" de tela cheia
    return <div className="flex h-screen items-center justify-center">Carregando...</div>;
  }

  if (!user) {
    // 1. Não está logado? Redireciona para o login.
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (!allowedRoles.includes(user.role)) {
    // 2. Logado, mas sem permissão? Redireciona para o dashboard "correto" dele.
    // (Usamos /dashboard-redirect que irá direcioná-lo com segurança)
    return <Navigate to="/dashboard-redirect" replace />;
  }

  // 3. Logado e com permissão? Renderiza a página solicitada.
  return children;
};
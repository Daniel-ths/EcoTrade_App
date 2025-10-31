// src/hooks/useAuth.ts

import { useState } from 'react';
import { User, UserRole } from './types';

// ---------- SIMULAÇÃO ----------
// Altere o 'role' aqui para testar os diferentes perfis
const MOCK_USER: User = {
  id: 'user-001',
  name: 'Produtor Rural Exemplo',
  email: 'produtor@fazenda.com',
  role: 'PRODUCER', // Mude para 'COMPANY' ou 'ADMIN' para testar
  createdAt: new Date().toISOString(),
};
// -------------------------------

/**
 * Hook de simulação de autenticação.
 * Em um app real, isso usaria Context API ou Zustand e faria chamadas de API.
 */
export const useAuth = () => {
  // Defina como 'null' para simular um usuário deslogado
  const [user] = useState<User | null>(MOCK_USER); 
  
  // Em um app real, teríamos 'loading', 'login(..)', 'logout()'
  // Por enquanto, 'user' e 'loading' são suficientes.
  const loading = false; 

  return { user, loading };
};
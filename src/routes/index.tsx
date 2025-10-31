// src/routes/index.tsx

import { createBrowserRouter, Navigate, Outlet } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { ProtectedRoute } from './ProtectedRoute';
import { useAuth } from '../hooks/useAuth';

// --- Placeholders das Páginas (para o roteador funcionar) ---
// (Vamos criar o conteúdo delas nos próximos passos)
const LoginPage = () => <div className="p-4"><h1>Página de Login</h1></div>;
const CadastroPage = () => <div className="p-4"><h1>Página de Cadastro</h1></div>;
const ProducerDashboard = () => <div className="p-4"><h1>Dashboard do Produtor</h1></div>;
const CompanyDashboard = () => <div className="p-4"><h1>Dashboard da Empresa</h1></div>;
const CompanyMarketplace = () => <div className="p-4"><h1>Marketplace (Empresa)</h1></div>;
const AdminDashboard = () => <div className="p-4"><h1>Dashboard do Admin</h1></div>;
const AdminValidation = () => <div className="p-4"><h1>Validação de Créditos (Admin)</h1></div>;
const NotFoundPage = () => <div className="p-4"><h1>404 - Página Não Encontrada</h1></div>;
// -------------------------------------------------------------

/**
 * Esta rota não renderiza UI. Ela apenas verifica o perfil do usuário logado
 * e o redireciona para o dashboard correto.
 */
const DashboardRedirect = () => {
  const { user } = useAuth();
  if (user?.role === 'PRODUCER') return <Navigate to="/produtor/dashboard" replace />;
  if (user?.role === 'COMPANY') return <Navigate to="/empresa/dashboard" replace />;
  if (user?.role === 'ADMIN') return <Navigate to="/admin/dashboard" replace />;
  return <Navigate to="/login" replace />; // Fallback
};

// --- Configuração do Roteador ---
export const router = createBrowserRouter([
  // Rotas Públicas
  { path: '/login', element: <LoginPage /> },
  { path: '/cadastro', element: <CadastroPage /> },

  // Rotas Protegidas (Usam o AppLayout)
  {
    path: '/',
    element: (
      <ProtectedRoute allowedRoles={['PRODUCER', 'COMPANY', 'ADMIN']}>
        <AppLayout /> 
      </ProtectedRoute>
    ),
    // Rotas "filhas" que renderizam dentro do <Outlet> do AppLayout
    children: [
      { index: true, element: <DashboardRedirect /> }, // Rota '/'
      { path: 'dashboard-redirect', element: <DashboardRedirect /> },

      // Rotas do Produtor
      {
        path: 'produtor',
        element: <ProtectedRoute allowedRoles={['PRODUCER']}><Outlet /></ProtectedRoute>,
        children: [
          { path: 'dashboard', element: <ProducerDashboard /> },
          // { path: 'registrar-creditos', element: <...> },
        ],
      },
      // Rotas da Empresa
      {
        path: 'empresa',
        element: <ProtectedRoute allowedRoles={['COMPANY']}><Outlet /></ProtectedRoute>,
        children: [
          { path: 'dashboard', element: <CompanyDashboard /> },
          { path: 'marketplace', element: <CompanyMarketplace /> },
        ],
      },
      // Rotas do Admin
      {
        path: 'admin',
        element: <ProtectedRoute allowedRoles={['ADMIN']}><Outlet /></ProtectedRoute>,
        children: [
          { path: 'dashboard', element: <AdminDashboard /> },
          { path: 'validacao', element: <AdminValidation /> },
        ],
      },
    ],
  },
  
  // Rota 404
  { path: '*', element: <NotFoundPage /> },
]);
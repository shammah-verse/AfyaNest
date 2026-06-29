import { createBrowserRouter, Navigate } from 'react-router-dom';
import RootLayout from '@/Pages/RootLayout';
import LandingPage from '@/Pages/LandingPage';
import LoginPage from '@/Pages/Auth/LoginPage';
import RegisterPage from '@/Pages/Auth/RegisterPage';
import ServicesPage from '@/Pages/Services/ServicesPage';
import CareRequestPage from '@/Pages/CareRequest/CareRequestPage';
import ProtectedRoute from '@/Components/ProtectedRoute';
import SpecialistLayout from '@/Pages/Specialist/SpecialistLayout';
import SpecialistDashboard from '@/Pages/Specialist/SpecialistDashboard';
import SpecialistOnboarding from '@/Pages/Specialist/SpecialistOnboarding';
import SpecialistBilling from '@/Pages/Specialist/SpecialistBilling';
import AdminLayout from '@/Pages/Admin/AdminLayout';
import AdminDashboard from '@/Pages/Admin/AdminDashboard';
import AdminRequests from '@/Pages/Admin/AdminRequests';
import AdminVerifications from '@/Pages/Admin/AdminVerifications';
import AdminClients from '@/Pages/Admin/AdminClients';
import ClientLayout from '@/Pages/Client/ClientLayout';
import ClientDashboard from '@/Pages/Client/ClientDashboard';
import ClientOnboarding from '@/Pages/Client/ClientOnboarding';


export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <RootLayout />,
      children: [
        {
          index: true,
          element: <LandingPage />,
        },
        {
          path: 'services',
          element: (
            <ProtectedRoute>
              <ServicesPage />
            </ProtectedRoute>
          ),
        },
        {
          path: 'login',
          element: <LoginPage />,
        },
        {
          path: 'register',
          element: <RegisterPage />,
        },
        {
          path: 'request-care',
          element: (
            <ProtectedRoute>
              <CareRequestPage />
            </ProtectedRoute>
          ),
        },
      ],
    },
    {
      path: '/specialist',
      element: (
        <ProtectedRoute requiredRole="SPECIALIST">
          <SpecialistLayout />
        </ProtectedRoute>
      ),
      children: [
        {
          index: true,
          element: <Navigate to="/specialist/dashboard" replace />,
        },
        {
          path: 'onboarding',
          element: <SpecialistOnboarding />,
        },
        {
          path: 'dashboard',
          element: <SpecialistDashboard />,
        },
        {
          path: 'billing',
          element: <SpecialistBilling />,
        },
      ],
    },
    {
      path: '/admin',
      element: (
        <ProtectedRoute requiredRole="ADMIN">
          <AdminLayout />
        </ProtectedRoute>
      ),
      children: [
        {
          index: true,
          element: <Navigate to="/admin/dashboard" replace />,
        },
        {
          path: 'dashboard',
          element: <AdminDashboard />,
        },
        {
          path: 'requests',
          element: <AdminRequests />,
        },
        {
          path: 'verifications',
          element: <AdminVerifications />,
        },
        {
          path: 'clients',
          element: <AdminClients />,
        },
      ],
    },
    {
      path: '/client',
      element: (
        <ProtectedRoute requiredRole="CLIENT">
          <ClientLayout />
        </ProtectedRoute>
      ),
      children: [
        {
          index: true,
          element: <Navigate to="/client/dashboard" replace />,
        },
        {
          path: 'onboarding',
          element: <ClientOnboarding />,
        },
        {
          path: 'dashboard',
          element: <ClientDashboard />,
        },
      ],
    },
    {
      path: '*',
      element: <Navigate to="/" replace />,
    },
  ],
  {
    basename: '/',
  }
);

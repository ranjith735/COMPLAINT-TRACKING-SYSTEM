import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import AuthLayout from '../layouts/AuthLayout';
import ProtectedRoute from '../components/auth/ProtectedRoute';
import { ROLES } from '../utils/constants';

// Auth Pages
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage';

// Dashboard
import DashboardPage from '../pages/dashboard/DashboardPage';

// Chat
import ChatPage from '../pages/chat/ChatPage';

// Admin
import UserManagement from '../pages/admin/UserManagement';
import DepartmentManagement from '../pages/admin/DepartmentManagement';
import CategoryManagement from '../pages/admin/CategoryManagement';
import SLARulesPage from '../pages/admin/SLARulesPage';
import EscalationRulesPage from '../pages/admin/EscalationRulesPage';
import BranchManagement from '../pages/admin/BranchManagement';
import SystemSettings from '../pages/admin/SystemSettings';

// Reports & Analytics
import ReportsPage from '../pages/reports/ReportsPage';
import AnalyticsPage from '../pages/analytics/AnalyticsPage';

// Audit
import AuditLogPage from '../pages/audit/AuditLogPage';

// Additional Enterprise Engines
import RulesEngine from '../pages/admin/RulesEngine';
import KnowledgeBasePage from '../pages/knowledge/KnowledgeBasePage';
import WorkflowBuilder from '../pages/admin/WorkflowBuilder';

// Profile & Settings
import ProfilePage from '../pages/dashboard/ProfilePage';
import UserSettingsPage from '../pages/dashboard/UserSettingsPage';
import ComplaintsPage from '../pages/dashboard/ComplaintsPage';

const allStaff = [ROLES.ADMIN, ROLES.MANAGER, ROLES.TEAM_LEAD, ROLES.SUPPORT_EXECUTIVE, ROLES.ENGINEER];

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AuthLayout />,
    children: [
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
      { path: 'forgot-password', element: <ForgotPasswordPage /> },
    ],
  },
  {
    path: '/',
    element: <ProtectedRoute><MainLayout /></ProtectedRoute>,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <ProtectedRoute allowedRoles={[...allStaff, ROLES.CUSTOMER]}><DashboardPage /></ProtectedRoute> },

      // Chat
      { path: 'chat', element: <ChatPage /> },

      // Knowledge
      { path: 'knowledge', element: <KnowledgeBasePage /> },

      // Profile & Settings
      { path: 'profile', element: <ProfilePage /> },
      { path: 'settings', element: <UserSettingsPage /> },
      { path: 'complaints', element: <ComplaintsPage /> },

      // Admin
      { path: 'admin/users', element: <ProtectedRoute allowedRoles={[ROLES.ADMIN]}><UserManagement /></ProtectedRoute> },
      { path: 'admin/departments', element: <ProtectedRoute allowedRoles={[ROLES.ADMIN]}><DepartmentManagement /></ProtectedRoute> },
      { path: 'admin/categories', element: <ProtectedRoute allowedRoles={[ROLES.ADMIN]}><CategoryManagement /></ProtectedRoute> },
      { path: 'admin/rules', element: <ProtectedRoute allowedRoles={[ROLES.ADMIN]}><RulesEngine /></ProtectedRoute> },
      { path: 'admin/workflow', element: <ProtectedRoute allowedRoles={[ROLES.ADMIN]}><WorkflowBuilder /></ProtectedRoute> },
      { path: 'admin/sla-rules', element: <ProtectedRoute allowedRoles={[ROLES.ADMIN]}><SLARulesPage /></ProtectedRoute> },
      { path: 'admin/escalation-rules', element: <ProtectedRoute allowedRoles={[ROLES.ADMIN]}><EscalationRulesPage /></ProtectedRoute> },
      { path: 'admin/branches', element: <ProtectedRoute allowedRoles={[ROLES.ADMIN]}><BranchManagement /></ProtectedRoute> },
      { path: 'admin/settings', element: <ProtectedRoute allowedRoles={[ROLES.ADMIN]}><SystemSettings /></ProtectedRoute> },

      // Reports & Analytics
      { path: 'reports', element: <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.MANAGER, ROLES.TEAM_LEAD]}><ReportsPage /></ProtectedRoute> },
      { path: 'analytics', element: <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.MANAGER]}><AnalyticsPage /></ProtectedRoute> },

      // Audit Logs
      { path: 'audit-logs', element: <ProtectedRoute allowedRoles={[ROLES.ADMIN]}><AuditLogPage /></ProtectedRoute> },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/login" replace />,
  },
]);

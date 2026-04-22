import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from 'react-hot-toast';
import { useStore } from './store';

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Cases from "./pages/Cases";
import Clients from "./pages/Clients";
import Documents from "./pages/Documents";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Help from "./pages/Help";
import MainLayout from "./components/layout/MainLayout";
import ProtectedRoute from "./components/layout/ProtectedRoute";

const RoleRoute = ({ children, allowedRoles }: { children: React.ReactNode, allowedRoles: string[] }) => {
  const { user } = useStore();
  const role = user?.role?.name || "Admin"; // Fallback to Admin for safety/demo if not loaded fully yet
  if (!allowedRoles.includes(role)) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
};

function App() {
  const { user } = useStore();
  const fetchUser = useStore((state) => state.fetchUser);
  
  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  useEffect(() => {
    if (user?.theme_preference === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (user?.theme_preference === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      // System default checking
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  }, [user?.theme_preference]);

  return (
    <>
      <Toaster position="top-right" />
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<Login />} />
          
          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/cases" element={<Cases />} />
              <Route path="/clients" element={<RoleRoute allowedRoles={['Admin', 'Lawyer']}><Clients /></RoleRoute>} />
              <Route path="/documents" element={<Documents />} />
              <Route path="/reports" element={<RoleRoute allowedRoles={['Admin']}><Reports /></RoleRoute>} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/help" element={<Help />} />
            </Route>
          </Route>
          
        </Routes>
      </Router>
    </>
  );
}

export default App;

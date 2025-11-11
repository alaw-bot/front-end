import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Import Pages and Components
import LoginPage from './pages/LoginPage';
import ProtectedRoute from './components/ProtectedRoute';
import AppLayout from './components/AppLayout';
import SuperAdminDashboard from './pages/SuperAdminDashboard';
import ResellerDashboard from './pages/ResellerDashboard';
import ResellersPage from './pages/ResellersPage';
import AllCustomersPage from './pages/AllCustomersPage';
import MyCustomersPage from './pages/MyCustomersPage';

// A simple 404 Not Found component
const NotFound = () => (
    <div className="flex items-center justify-center h-screen bg-slate-900">
        <h1 className="text-4xl text-white">404 - Page Not Found</h1>
    </div>
);

// A helper component to redirect logged-in users from the root path ("/")
// to their respective dashboards.
const HomeRedirect = () => {
    const { user } = useAuth();
    if (user?.role === 'SUPER_ADMIN') {
        return <Navigate to="/super-admin/dashboard" replace />;
    }
    if (user?.role === 'reseller') {
        return <Navigate to="/reseller/dashboard" replace />;
    }
    // If for some reason a user is authenticated but has no role, send to login
    return <Navigate to="/login" replace />;
};

function App() {
    return (
        <AuthProvider>
            <Routes>
                {/* Public route for login */}
                <Route path="/login" element={<LoginPage />} />

                {/* This is the main Protected Layout Route. 
                    It handles all paths under the root "/" for authenticated users.
                */}
                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            <AppLayout />
                        </ProtectedRoute>
                    }
                >
                    {/* Index route to handle the base path "/" after login */}
                    <Route index element={<HomeRedirect />} />

                    {/* Super Admin Child Routes */}
                    <Route path="super-admin/dashboard" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN']}><SuperAdminDashboard /></ProtectedRoute>} />
                    <Route path="resellers" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN']}><ResellersPage /></ProtectedRoute>} />
                    <Route path="all-customers" element={<ProtectedRoute allowedRoles={['SUPER_ADMIN']}><AllCustomersPage /></ProtectedRoute>} />
                    
                    {/* Reseller Child Routes */}
                    <Route path="reseller/dashboard" element={<ProtectedRoute allowedRoles={['reseller']}><ResellerDashboard /></ProtectedRoute>} />
                    <Route path="my-customers" element={<ProtectedRoute allowedRoles={['reseller']}><MyCustomersPage /></ProtectedRoute>} />
                </Route>
                
                {/* Catch-all route for pages that don't exist */}
                <Route path="/not-found" element={<NotFound />} />
                <Route path="*" element={<Navigate to="/not-found" replace />} />
            </Routes>
        </AuthProvider>
    );
}

export default App;


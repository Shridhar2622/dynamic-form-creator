import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import TeacherDashboard from './pages/TeacherDashboard';
import FormBuilder from './pages/FormBuilder';
import StudentDashboard from './pages/StudentDashboard';
import FormView from './pages/FormView';
import Analytics from './pages/Analytics';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/" />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" />;

  return <Layout>{children}</Layout>;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          
          {/* Teacher Routes */}
          <Route path="/teacher" element={
            <ProtectedRoute allowedRoles={['TEACHER', 'ADMIN']}>
              <TeacherDashboard />
            </ProtectedRoute>
          } />
          <Route path="/teacher/create" element={
            <ProtectedRoute allowedRoles={['TEACHER', 'ADMIN']}>
              <FormBuilder />
            </ProtectedRoute>
          } />
          <Route path="/teacher/analytics/:id" element={
            <ProtectedRoute allowedRoles={['TEACHER', 'ADMIN']}>
              <Analytics />
            </ProtectedRoute>
          } />

          {/* Student Routes */}
          <Route path="/student" element={
            <ProtectedRoute allowedRoles={['STUDENT']}>
              <StudentDashboard />
            </ProtectedRoute>
          } />
          <Route path="/student/form/:id" element={
            <ProtectedRoute allowedRoles={['STUDENT']}>
              <FormView />
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

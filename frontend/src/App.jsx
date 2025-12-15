// frontend/src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import Dashboard from './pages/DashboardPage';
import HistoryPage from './pages/HistoryPage';
import WellnessAssistantPage from './pages/WellnessAssistantPage';
import Layout from './components/Layout';
import { useAuth } from './context/AuthContext';

function App() {
  const { token, loading } = useAuth();
  const isAuthenticated = !!token;

  if (loading) {
    return (
      <div style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#000',
        color: 'white'
      }}>
        Loading...
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={
          !isAuthenticated ? <LoginPage /> : <Navigate to="/dashboard" replace />
        } />
        <Route path="/signup" element={
          !isAuthenticated ? <SignupPage /> : <Navigate to="/dashboard" replace />
        } />

        {/* Protected routes wrapped in Layout */}
        <Route path="/dashboard" element={
          isAuthenticated ? (
            <Layout>
              <Dashboard />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        } />

        <Route path="/history" element={
          isAuthenticated ? (
            <Layout>
              <HistoryPage />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        } />

        <Route path="/resources" element={
          isAuthenticated ? (
            <Layout>
              <WellnessAssistantPage />
            </Layout>
          ) : (
            <Navigate to="/login" replace />
          )
        } />

        {/* Default route */}
        <Route path="/" element={
          isAuthenticated ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Navigate to="/login" replace />
          )
        } />

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
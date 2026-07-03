import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './lib/theme'
import { AuthProvider, useAuth } from './lib/auth'
import { ProtectedRoute } from './components/ProtectedRoute'
import { Layout } from './components/Layout'
import { Login } from './pages/Login'
import { InternDashboard } from './pages/dashboards/InternDashboard'
import { ScrumMasterDashboard } from './pages/dashboards/ScrumMasterDashboard'
import { TechDirectorDashboard } from './pages/dashboards/TechDirectorDashboard'
import { HRDashboard } from './pages/dashboards/HRDashboard'
import { ComingSoon } from './pages/ComingSoon'

function DashboardRouter() {
  const { user } = useAuth()
  switch (user?.role) {
    case 'intern':
      return <InternDashboard />
    case 'scrum_master':
      return <ScrumMasterDashboard />
    case 'tech_director':
      return <TechDirectorDashboard />
    case 'hr_admin':
      return <HRDashboard />
    default:
      return null
  }
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Layout>
                    <DashboardRouter />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/tasks"
              element={
                <ProtectedRoute>
                  <Layout>
                    <ComingSoon title="Task board" />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/team"
              element={
                <ProtectedRoute>
                  <Layout>
                    <ComingSoon title="Team management" />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/analytics"
              element={
                <ProtectedRoute>
                  <Layout>
                    <ComingSoon title="Analytics & reports" />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/calendar"
              element={
                <ProtectedRoute>
                  <Layout>
                    <ComingSoon title="Calendar" />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/chat"
              element={
                <ProtectedRoute>
                  <Layout>
                    <ComingSoon title="Chat" />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute allowedRoles={['hr_admin', 'tech_director']}>
                  <Layout>
                    <ComingSoon title="Settings" />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App

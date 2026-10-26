import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import SSHLogMonitor from './pages/SSHLogMonitor'
import BruteForceDetection from './pages/BruteForceDetection'
import AdaptiveBaseline from './pages/AdaptiveBaseline'
import DeceptionCredentials from './pages/DeceptionCredentials'
import AlertCenter from './pages/AlertCenter'
import IncidentResponse from './pages/IncidentResponse'
import SourceIPAnalysis from './pages/SourceIPAnalysis'
import SplunkSearch from './pages/SplunkSearch'
import DataSources from './pages/DataSources'
import HostInventory from './pages/HostInventory'
import AnalyticsReports from './pages/AnalyticsReports'
import NotificationSettings from './pages/NotificationSettings'
import DetectionRules from './pages/DetectionRules'
import EnrichmentInvestigation from './pages/EnrichmentInvestigation'
import SystemSettings from './pages/SystemSettings'
import HomePage from './pages/HomePage'
import CustomCursor from './components/Cursor'
import Background3D from './components/Background3D'

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token')
  if (!token) {
    return <Navigate to="/login" replace />
  }
  return children
}

function PublicRoute({ children }) {
  const token = localStorage.getItem('token')
  if (token) {
    return <Navigate to="/" replace />
  }
  return children
}

export default function App() {
  return (
    <>
      <Background3D />
      <CustomCursor />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          } />
          <Route path="/register" element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          } />
          <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
            <Route index element={<HomePage />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="ssh-logs" element={<SSHLogMonitor />} />
            <Route path="brute-force" element={<BruteForceDetection />} />
            <Route path="adaptive-baseline" element={<AdaptiveBaseline />} />
            <Route path="deception" element={<DeceptionCredentials />} />
            <Route path="alerts" element={<AlertCenter />} />
            <Route path="incidents" element={<IncidentResponse />} />
            <Route path="source-ip" element={<SourceIPAnalysis />} />
            <Route path="splunk-search" element={<SplunkSearch />} />
            <Route path="data-sources" element={<DataSources />} />
            <Route path="hosts" element={<HostInventory />} />
            <Route path="analytics" element={<AnalyticsReports />} />
            <Route path="notifications" element={<NotificationSettings />} />
            <Route path="detection-rules" element={<DetectionRules />} />
            <Route path="enrichment" element={<EnrichmentInvestigation />} />
            <Route path="settings" element={<SystemSettings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

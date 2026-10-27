import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './components/AppLayout.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import { AuthPage, Dashboard, PortalPage, QuizStudio, AssessmentPage, ResultsPage } from './pages/Pages.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/register" element={<AuthPage mode="register" />} />
      <Route path="/forgot-password" element={<AuthPage mode="forgot" />} />
      <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/competencies" element={<PortalPage type="competencies" />} />
        <Route path="/skill-gaps" element={<PortalPage type="skill-gaps" />} />
        <Route path="/learning-pathways" element={<PortalPage type="learning-pathways" />} />
        <Route path="/courses" element={<PortalPage type="courses" />} />
        <Route path="/assessments" element={<AssessmentPage />} />
        <Route path="/assessments/:id" element={<AssessmentPage />} />
        <Route path="/assessment-results/:id" element={<ResultsPage />} />
        <Route path="/quiz-studio" element={<QuizStudio />} />
        <Route path="/learning-assistant" element={<PortalPage type="learning-assistant" />} />
        <Route path="/learning-progress" element={<PortalPage type="learning-progress" />} />
        <Route path="/profile" element={<PortalPage type="profile" />} />
        <Route path="/settings" element={<PortalPage type="settings" />} />
        <Route path="/admin/dashboard" element={<ProtectedRoute role="admin"><PortalPage type="admin-dashboard" /></ProtectedRoute>} />
        <Route path="/admin/analytics" element={<ProtectedRoute role="admin"><PortalPage type="admin-analytics" /></ProtectedRoute>} />
        <Route path="/admin/courses" element={<ProtectedRoute role="admin"><PortalPage type="admin-courses" /></ProtectedRoute>} />
        <Route path="/admin/assessments" element={<ProtectedRoute role="admin"><PortalPage type="admin-assessments" /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute role="admin"><PortalPage type="admin-users" /></ProtectedRoute>} />
        <Route path="/admin/reports" element={<ProtectedRoute role="admin"><PortalPage type="admin-reports" /></ProtectedRoute>} />
        <Route path="*" element={<PortalPage type="not-found" />} />
      </Route>
    </Routes>
  )
}

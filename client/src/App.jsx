import { Navigate, Route, Routes } from 'react-router-dom'
import RoleGate from './components/layout/RoleGate'
import AppLayout from './layouts/AppLayout'
import AuthLayout from './layouts/AuthLayout'
import AdminAnalyticsPage from './pages/admin/AdminAnalyticsPage'
import AdminAssessmentsPage from './pages/admin/AdminAssessmentsPage'
import AdminCoursesPage from './pages/admin/AdminCoursesPage'
import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import AdminReportsPage from './pages/admin/AdminReportsPage'
import AdminUsersPage from './pages/admin/AdminUsersPage'
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import AssessmentAttemptPage from './pages/learner/AssessmentAttemptPage'
import AssessmentResultsPage from './pages/learner/AssessmentResultsPage'
import AssessmentsPage from './pages/learner/AssessmentsPage'
import CompetenciesPage from './pages/learner/CompetenciesPage'
import CourseDetailPage from './pages/learner/CourseDetailPage'
import CoursesPage from './pages/learner/CoursesPage'
import DashboardPage from './pages/learner/DashboardPage'
import LearningAssistantPage from './pages/learner/LearningAssistantPage'
import LearningPathwaysPage from './pages/learner/LearningPathwaysPage'
import LearningProgressPage from './pages/learner/LearningProgressPage'
import QuizStudioPage from './pages/learner/QuizStudioPage'
import SkillGapsPage from './pages/learner/SkillGapsPage'

export default function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ForgotPasswordPage />} />
      </Route>
      <Route element={<AppLayout />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/competencies" element={<CompetenciesPage />} />
        <Route path="/skill-gaps" element={<SkillGapsPage />} />
        <Route path="/learning-pathways" element={<LearningPathwaysPage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/:id" element={<CourseDetailPage />} />
        <Route path="/assessments" element={<AssessmentsPage />} />
        <Route path="/assessments/:id" element={<AssessmentAttemptPage />} />
        <Route path="/assessment-results/:id" element={<AssessmentResultsPage />} />
        <Route path="/quiz-studio" element={<QuizStudioPage />} />
        <Route path="/learning-progress" element={<LearningProgressPage />} />
        <Route path="/learning-assistant" element={<LearningAssistantPage />} />
        <Route
          path="/admin/dashboard"
          element={
            <RoleGate role="admin">
              <AdminDashboardPage />
            </RoleGate>
          }
        />
        <Route
          path="/admin/analytics"
          element={
            <RoleGate role="admin">
              <AdminAnalyticsPage />
            </RoleGate>
          }
        />
        <Route
          path="/admin/courses"
          element={
            <RoleGate role="admin">
              <AdminCoursesPage />
            </RoleGate>
          }
        />
        <Route
          path="/admin/assessments"
          element={
            <RoleGate role="admin">
              <AdminAssessmentsPage />
            </RoleGate>
          }
        />
        <Route
          path="/admin/users"
          element={
            <RoleGate role="admin">
              <AdminUsersPage />
            </RoleGate>
          }
        />
        <Route
          path="/admin/reports"
          element={
            <RoleGate role="admin">
              <AdminReportsPage />
            </RoleGate>
          }
        />
      </Route>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

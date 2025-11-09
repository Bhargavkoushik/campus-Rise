import { Container } from '@chakra-ui/react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Routes, Route, Navigate } from 'react-router-dom'
import Home from '@/pages/Home'
import Opportunities from '@/pages/student/Opportunities'
import JobDetails from '@/pages/student/JobDetails'
import MyApplications from '@/pages/student/MyApplications'
import Resources from '@/pages/student/Resources'
import CourseDetails from '@/pages/student/CourseDetails'
import Quiz from '@/pages/student/Quiz'
import QuizResult from '@/pages/student/QuizResult'
import AdminDashboard from '@/pages/admin/AdminDashboard'
import QuizResults from '@/pages/admin/QuizResults'
import AdminOpportunities from '@/pages/admin/AdminOpportunities'
import AdminResources from '@/pages/admin/AdminResources'
import Login from '@/pages/Login'
import Register from '@/pages/Register'
import Profile from '@/pages/Profile'
import { AuthProvider, useAuth } from '@/context/AuthContext'
import { AppProvider } from '@/context/AppContext'

function Protected({ children, role }: { children: JSX.Element; role?: 'admin' | 'student' }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (role && user.role !== role) return <Navigate to="/" replace />
  return children
}

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <Navbar />
        <Container maxW="7xl" py={6}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Protected><Profile /></Protected>} />
            <Route path="/opportunities" element={<Opportunities />} />
            <Route path="/opportunities/:id" element={<JobDetails />} />
            <Route path="/applications" element={<Protected><MyApplications /></Protected>} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/courses/:id" element={<CourseDetails />} />
            <Route path="/courses/:id/quiz" element={<Protected><Quiz /></Protected>} />
            <Route path="/courses/:id/quiz/result" element={<Protected><QuizResult /></Protected>} />
            <Route path="/admin" element={<Protected role="admin"><AdminDashboard /></Protected>} />
            <Route path="/admin/profile" element={<Protected role="admin"><Profile /></Protected>} />
            <Route path="/admin/quiz-results" element={<Protected role="admin"><QuizResults /></Protected>} />
            <Route path="/admin/opportunities" element={<Protected role="admin"><AdminOpportunities /></Protected>} />
            <Route path="/admin/resources" element={<Protected role="admin"><AdminResources /></Protected>} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Container>
        <Footer />
      </AppProvider>
    </AuthProvider>
  )
}

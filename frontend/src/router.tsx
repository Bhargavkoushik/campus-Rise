import { Navigate, createBrowserRouter } from 'react-router-dom'
import Home from '@/pages/Home'
import Opportunities from '@/pages/student/Opportunities'
import JobDetails from '@/pages/student/JobDetails'
import MyApplications from '@/pages/student/MyApplications'
import Resources from '@/pages/student/Resources'
import CourseDetails from '@/pages/student/CourseDetails'
import Quiz from '@/pages/student/Quiz'
import QuizResult from '@/pages/student/QuizResult'
import AdminDashboard from '@/pages/admin/AdminDashboard'
import Login from '@/pages/Login'
import Register from '@/pages/Register'
import Profile from '@/pages/Profile'

export const routes = [
  { path: '/', element: <Home /> },
  { path: '/login', element: <Login /> },
  { path: '/register', element: <Register /> },
  { path: '/profile', element: <Profile /> },
  { path: '/opportunities', element: <Opportunities /> },
  { path: '/opportunities/:id', element: <JobDetails /> },
  { path: '/applications', element: <MyApplications /> },
  { path: '/resources', element: <Resources /> },
  { path: '/courses/:id', element: <CourseDetails /> },
  { path: '/courses/:id/quiz', element: <Quiz /> },
  { path: '/courses/:id/quiz/result', element: <QuizResult /> },
  { path: '/admin', element: <AdminDashboard /> },
  { path: '*', element: <Navigate to='/' /> }
]

export const router = createBrowserRouter(routes)

import { Route, Routes, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useAuthStore } from './store/authStore'
import { useEffect } from 'react'

// Pages
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import About from './pages/About'
import Contact from './pages/Contact'
import News from './pages/News'
import Dashboard from './pages/Dashboard'
import Courses from './pages/Courses'
import CourseDetails from './pages/CourseDetails'
import MyCourses from './pages/MyCourses'
import Profile from './pages/Profile'
import AdminDashboard from './pages/AdminDashboard'
import AdminCourses from './pages/AdminCourses'
import AdminUsers from './pages/AdminUsers'
import InstructorDashboard from './pages/InstructorDashboard'
import CourseContent from './pages/CourseContent'
import Terms from './pages/Terms'
import Privacy from './pages/Privacy'
import Cookie from './pages/Cookie'

// Layout
import Layout from './components/Layout'

function App() {
  const { isAuthenticated, user, initializeAuth } = useAuthStore()

  useEffect(() => {
    initializeAuth()
  }, [initializeAuth])

  const PrivateRoute = ({ children }) => {
    return isAuthenticated ? children : <Navigate to="/login" />
  }

  const AdminRoute = ({ children }) => {
    if (!isAuthenticated) return <Navigate to="/login" />
    if (user?.role !== 'admin') return <Navigate to="/dashboard" />
    return children
  }

  const InstructorRoute = ({ children }) => {
    if (!isAuthenticated) return <Navigate to="/login" />
    if (!['instructor', 'admin'].includes(user?.role)) return <Navigate to="/dashboard" />
    return children
  }

  const StudentRoute = ({ children }) => {
    if (!isAuthenticated) return <Navigate to="/login" />
    if (user?.role === 'admin') return <Navigate to="/admin" />
    if (user?.role === 'instructor') return <Navigate to="/instructor" />
    return children
  }

  return (
    <>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/news" element={<News />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Legal Pages */}
        <Route path="/legal/terms" element={<Terms />} />
        <Route path="/legal/privacy" element={<Privacy />} />
        <Route path="/legal/cookie" element={<Cookie />} />
        
        <Route path="/" element={<Layout />}>
          {/* Student Routes */}
          <Route path="dashboard" element={<StudentRoute><Dashboard /></StudentRoute>} />
          <Route path="courses" element={<PrivateRoute><Courses /></PrivateRoute>} />
          <Route path="courses/:id" element={<PrivateRoute><CourseDetails /></PrivateRoute>} />
          <Route path="my-courses" element={<StudentRoute><MyCourses /></StudentRoute>} />
          <Route path="course-content/:id" element={<PrivateRoute><CourseContent /></PrivateRoute>} />
          <Route path="profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
          
          {/* Instructor Routes */}
          <Route path="instructor" element={<InstructorRoute><InstructorDashboard /></InstructorRoute>} />
          <Route path="instructor/courses" element={<InstructorRoute><InstructorDashboard /></InstructorRoute>} />
          <Route path="instructor/courses/create" element={<InstructorRoute><InstructorDashboard /></InstructorRoute>} />
          
          {/* Admin Routes */}
          <Route path="admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="admin/courses" element={<AdminRoute><AdminCourses /></AdminRoute>} />
          <Route path="admin/users" element={<AdminRoute><AdminUsers /></AdminRoute>} />
        </Route>
        
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  )
}

export default App

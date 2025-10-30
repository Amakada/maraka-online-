import { useState, useEffect } from 'react'
import { useAuthStore } from '../store/authStore'
import { useNavigate } from 'react-router-dom'
import { FiBook, FiUsers, FiTrendingUp, FiArrowRight, FiPlus, FiLogOut } from 'react-icons/fi'
import api from '../utils/api'
import toast from 'react-hot-toast'

export default function InstructorDashboard() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleSignOut = () => {
    logout()
    navigate('/')
  }
  const [stats, setStats] = useState({
    totalCourses: 0,
    totalStudents: 0,
    totalRevenue: 0,
    avgRating: 0
  })
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      // Fetch instructor's courses
      const coursesResponse = await api.get('/courses')
      const instructorCourses = coursesResponse.data.courses.filter(
        c => c.instructor?._id === user?._id
      )
      setCourses(instructorCourses.slice(0, 5))
      
      // Calculate stats
      const totalCourses = instructorCourses.length
      const totalStudents = instructorCourses.reduce((sum, c) => sum + (c.enrolledStudents || 0), 0)
      const avgRating = instructorCourses.length > 0
        ? (instructorCourses.reduce((sum, c) => sum + (c.rating || 0), 0) / instructorCourses.length).toFixed(1)
        : 0
      const totalRevenue = instructorCourses.reduce((sum, c) => sum + (c.price || 0) * (c.enrolledStudents || 0), 0)

      setStats({
        totalCourses,
        totalStudents,
        totalRevenue,
        avgRating
      })
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error)
      toast.error('Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  const statsData = [
    { 
      label: 'My Courses', 
      value: stats.totalCourses, 
      icon: FiBook, 
      color: 'primary',
      change: '+2' 
    },
    { 
      label: 'Total Students', 
      value: stats.totalStudents, 
      icon: FiUsers, 
      color: 'info',
      change: '+15%' 
    },
    { 
      label: 'Estimated Revenue', 
      value: `$${stats.totalRevenue.toLocaleString()}`, 
      icon: FiTrendingUp, 
      color: 'success',
      change: '+8%' 
    },
    { 
      label: 'Average Rating', 
      value: stats.avgRating > 0 ? stats.avgRating : 'N/A', 
      icon: FiTrendingUp, 
      color: 'warning',
      change: '+0.2' 
    },
  ]

  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">Instructor Dashboard</h1>
            <p className="text-base-content/70">Welcome back, {user?.name?.split(' ')[0]}</p>
          </div>
          <button 
            className="btn btn-primary"
            onClick={() => navigate('/instructor/courses/create')}
          >
            <FiPlus className="mr-2" />
            Create New Course
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsData.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card bg-base-100 shadow">
              <div className="card-body">
                <div className="flex items-center justify-between mb-2">
                  <div className={`w-12 h-12 rounded-lg bg-${stat.color}/10 flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 text-${stat.color}`} />
                  </div>
                  <span className={`badge badge-sm badge-${stat.color}`}>{stat.change}</span>
                </div>
                <p className="text-sm opacity-70">{stat.label}</p>
                <p className="text-3xl font-bold mt-1">{stat.value}</p>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Recent Courses */}
        <div className="card bg-base-100 shadow">
          <div className="card-header p-6 border-b">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">My Courses</h3>
              <button 
                className="btn btn-sm btn-ghost"
                onClick={() => navigate('/instructor/courses')}
              >
                View All
                <FiArrowRight className="ml-2" />
              </button>
            </div>
          </div>
          <div className="card-body">
            {loading ? (
              <div className="flex justify-center py-8">
                <span className="loading loading-spinner"></span>
              </div>
            ) : courses.length > 0 ? (
              <div className="space-y-4">
                {courses.map(course => (
                  <div key={course._id} className="flex items-center gap-4 p-3 bg-base-200 rounded-lg cursor-pointer hover:bg-base-300"
                    onClick={() => navigate(`/courses/${course._id}`)}>
                    <div className="avatar">
                      <div className="w-16 h-16 rounded">
                        <img src={course.thumbnail || course.image || 'https://via.placeholder.com/64'} alt={course.title} />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold">{course.title}</h4>
                      <div className="flex items-center gap-4 text-sm text-base-content/70 mt-1">
                        <span>{course.enrolledStudents || 0} students</span>
                        <span className="flex items-center gap-1">
                          <span className="text-yellow-400">★</span>
                          {course.rating || 'N/A'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-base-content/70 mb-4">You haven't created any courses yet</p>
                <button 
                  className="btn btn-primary"
                  onClick={() => navigate('/instructor/courses/create')}
                >
                  <FiPlus className="mr-2" />
                  Create Your First Course
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card bg-base-100 shadow">
          <div className="card-header p-6 border-b">
            <h3 className="text-xl font-bold">Quick Actions</h3>
          </div>
          <div className="card-body">
            <div className="space-y-3">
              <button
                className="btn btn-primary btn-block justify-start"
                onClick={() => navigate('/instructor/courses/create')}
              >
                <FiBook className="mr-2" />
                Create New Course
              </button>
              <button
                className="btn btn-info btn-block justify-start"
                onClick={() => navigate('/instructor/courses')}
              >
                <FiBook className="mr-2" />
                Manage My Courses
              </button>
              <button
                className="btn btn-success btn-block justify-start"
                onClick={() => navigate('/instructor/students')}
              >
                <FiUsers className="mr-2" />
                View My Students
              </button>
              <button
                className="btn btn-warning btn-block justify-start"
                onClick={() => navigate('/profile')}
              >
                <FiTrendingUp className="mr-2" />
                View Analytics
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card bg-base-100 shadow">
        <div className="card-header p-6 border-b">
          <h3 className="text-xl font-bold">Recent Activity</h3>
        </div>
        <div className="card-body">
          <div className="space-y-4">
            {[
              { action: 'New enrollment', course: 'Fullstack Web Development', student: 'John Doe', time: '2 hours ago' },
              { action: 'Course completed', course: 'Data Analysis', student: 'Jane Smith', time: '1 day ago' },
              { action: 'New course published', course: 'AI Software Engineering', time: '3 days ago' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-base-200 rounded-lg">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <FiUsers className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-sm">{activity.action}</div>
                  <div className="text-xs opacity-70">
                    {activity.course}
                    {activity.student && ` • ${activity.student}`}
                  </div>
                </div>
                <div className="text-xs opacity-50">{activity.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sign Out Button */}
      <div className="mt-8 flex justify-center">
        <button
          className="btn btn-outline btn-error"
          onClick={handleSignOut}
        >
          <FiLogOut className="mr-2" />
          Sign Out
        </button>
      </div>
    </div>
  )
}


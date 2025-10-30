import { useNavigate } from 'react-router-dom'
import { FiUsers, FiBook, FiDollarSign, FiTrendingUp, FiArrowRight, FiLogOut } from 'react-icons/fi'
import { mockCourses } from '../utils/mockData'
import { useAuthStore } from '../store/authStore'

export default function AdminDashboard() {
  const navigate = useNavigate()
  const { logout } = useAuthStore()

  const handleSignOut = () => {
    logout()
    navigate('/')
  }

  const stats = [
    { label: 'Total Courses', value: mockCourses.length, icon: FiBook, color: 'primary', change: '+12%' },
    { label: 'Total Students', value: 1234, icon: FiUsers, color: 'info', change: '+8%' },
    { label: 'Revenue', value: '$45,234', icon: FiDollarSign, color: 'success', change: '+15%' },
    { label: 'Growth Rate', value: '12.5%', icon: FiTrendingUp, color: 'warning', change: '+2%' },
  ]

  const recentActivities = [
    { action: 'New course created', user: 'John Doe', time: '2 hours ago', type: 'course' },
    { action: 'New user registered', user: 'Jane Smith', time: '3 hours ago', type: 'user' },
    { action: 'Course enrollment', user: 'Mike Johnson', time: '4 hours ago', type: 'enrollment' },
    { action: 'Course completed', user: 'Sarah Wilson', time: '5 hours ago', type: 'completion' },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-base-content/70">Overview of your learning management system</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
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
        {/* Recent Activity */}
        <div className="card bg-base-100 shadow">
          <div className="card-header p-6 border-b">
            <h3 className="text-xl font-bold">Recent Activity</h3>
          </div>
          <div className="card-body">
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-base-200 rounded-lg">
                  <div className={`w-10 h-10 rounded-full bg-${activity.type === 'course' ? 'primary' : activity.type === 'user' ? 'info' : 'success'}/10 flex items-center justify-center`}>
                    {activity.type === 'course' && <FiBook className="w-5 h-5 text-primary" />}
                    {activity.type === 'user' && <FiUsers className="w-5 h-5 text-info" />}
                    {activity.type === 'enrollment' && <FiTrendingUp className="w-5 h-5 text-success" />}
                    {activity.type === 'completion' && <FiTrendingUp className="w-5 h-5 text-success" />}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-sm">{activity.action}</div>
                    <div className="text-xs opacity-70">{activity.user}</div>
                  </div>
                  <div className="text-xs opacity-50">{activity.time}</div>
                </div>
              ))}
            </div>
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
                onClick={() => navigate('/admin/courses')}
              >
                <FiBook className="mr-2" />
                Manage Courses
              </button>
              <button
                className="btn btn-info btn-block justify-start"
                onClick={() => navigate('/admin/users')}
              >
                <FiUsers className="mr-2" />
                Manage Users
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Courses */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Recent Courses</h2>
          <button className="btn btn-sm btn-ghost" onClick={() => navigate('/admin/courses')}>
            View All
            <FiArrowRight className="ml-2" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockCourses.slice(0, 3).map(course => (
            <div key={course._id} className="card bg-base-100 shadow hover:shadow-lg transition-shadow">
              <figure className="h-40 overflow-hidden">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
              </figure>
              <div className="card-body">
                <h3 className="card-title text-lg">{course.title}</h3>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1">
                    <FiUsers className="w-4 h-4" />
                    {course.enrolledStudents} students
                  </span>
                  <span className="font-bold text-primary">${course.price}</span>
                </div>
                <button className="btn btn-sm btn-primary btn-block mt-2">
                  View Details
                </button>
              </div>
            </div>
          ))}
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

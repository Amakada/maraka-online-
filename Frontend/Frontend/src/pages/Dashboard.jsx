import { useState } from 'react'
import { useAuthStore } from '../store/authStore'
import { useNavigate } from 'react-router-dom'
import { FiBook, FiUsers, FiAward, FiTrendingUp, FiArrowRight, FiLogOut } from 'react-icons/fi'
import { mockCourses, mockEnrolledCourses } from '../utils/mockData'

export default function Dashboard() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleSignOut = () => {
    logout()
    navigate('/')
  }

  const stats = [
    { label: 'Enrolled Courses', value: mockEnrolledCourses.length, icon: FiBook, color: 'primary' },
    { label: 'Completed', value: 2, icon: FiAward, color: 'success' },
    { label: 'In Progress', value: 1, icon: FiTrendingUp, color: 'info' },
    { label: 'Certificates', value: 1, icon: FiAward, color: 'warning' },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Welcome back, {user?.name?.split(' ')[0]}!</h1>
        <p className="text-base-content/70">Continue your learning journey</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card bg-base-100 shadow">
              <div className="card-body">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm opacity-70">{stat.label}</p>
                    <p className="text-3xl font-bold mt-1">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-lg bg-${stat.color}/10 flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 text-${stat.color}`} />
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Recent Courses */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">My Courses</h2>
          <button 
            className="btn btn-sm btn-ghost"
            onClick={() => navigate('/my-courses')}
          >
            View All
            <FiArrowRight className="ml-2" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockEnrolledCourses.slice(0, 3).map(course => (
            <div key={course._id} className="card bg-base-100 shadow hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => navigate(`/course-content/${course._id}`)}>
              <figure className="h-48 overflow-hidden">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
              </figure>
              <div className="card-body">
                <h3 className="card-title text-lg">{course.title}</h3>
                <p className="text-sm text-base-content/70">{course.instructor}</p>
                <div className="flex items-center justify-between mt-4">
                  <div className="badge badge-primary">{course.progress || 45}% Complete</div>
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-400">★</span>
                    <span className="text-sm">{course.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Courses */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Recommended for You</h2>
          <button 
            className="btn btn-sm btn-ghost"
            onClick={() => navigate('/courses')}
          >
            Browse All
            <FiArrowRight className="ml-2" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockCourses.slice(0, 3).map(course => (
            <div key={course._id} className="card bg-base-100 shadow hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => navigate(`/courses/${course._id}`)}>
              <figure className="h-48 overflow-hidden">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
              </figure>
              <div className="card-body">
                <div className="badge badge-outline mb-2">{course.category}</div>
                <h3 className="card-title text-lg">{course.title}</h3>
                <p className="text-sm text-base-content/70 line-clamp-2">{course.description}</p>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-4 text-sm">
                    <span className="flex items-center gap-1">
                      <FiUsers className="w-4 h-4" />
                      {course.enrolledStudents}
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="text-yellow-400">★</span>
                      {course.rating}
                    </span>
                  </div>
                  <div className="font-bold text-primary">${course.price}</div>
                </div>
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

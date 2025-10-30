import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockEnrolledCourses } from '../utils/mockData'
import { FiPlay, FiClock, FiCheckCircle } from 'react-icons/fi'

export default function MyCourses() {
  const navigate = useNavigate()
  const [filter, setFilter] = useState('all')

  const coursesWithProgress = mockEnrolledCourses.map(course => ({
    ...course,
    progress: Math.floor(Math.random() * 100),
    completedLessons: Math.floor(Math.random() * 24)
  }))

  const filteredCourses = filter === 'all' 
    ? coursesWithProgress 
    : filter === 'in-progress'
    ? coursesWithProgress.filter(c => c.progress < 100)
    : coursesWithProgress.filter(c => c.progress === 100)

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">My Courses</h1>
        <p className="text-base-content/70">Continue learning where you left off</p>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6">
        {[
          { id: 'all', label: 'All Courses' },
          { id: 'in-progress', label: 'In Progress' },
          { id: 'completed', label: 'Completed' }
        ].map(option => (
          <button
            key={option.id}
            className={`btn ${filter === option.id ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setFilter(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>

      {/* Courses */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map(course => (
          <div
            key={course._id}
            className="card bg-base-100 shadow hover:shadow-lg transition-shadow"
          >
            <figure className="h-48 overflow-hidden">
              <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
            </figure>
            <div className="card-body">
              <h3 className="card-title text-lg">{course.title}</h3>
              <p className="text-sm text-base-content/70 mb-3">{course.instructor}</p>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span>Progress</span>
                  <span className="font-semibold">{course.progress}%</span>
                </div>
                <progress className="progress progress-primary" value={course.progress} max="100"></progress>
              </div>

              <div className="flex items-center justify-between text-sm text-base-content/70 mb-4">
                <div className="flex items-center gap-2">
                  <FiCheckCircle className="w-4 h-4" />
                  <span>{course.completedLessons}/{course.lessons} lessons</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiClock className="w-4 h-4" />
                  <span>{course.duration}</span>
                </div>
              </div>

              <button
                className="btn btn-primary btn-block"
                onClick={() => navigate(`/course-content/${course._id}`)}
              >
                <FiPlay className="w-4 h-4 mr-2" />
                Continue Learning
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-12">
          <p className="text-lg text-base-content/70 mb-4">No courses found</p>
          <button className="btn btn-primary" onClick={() => navigate('/courses')}>
            Browse Courses
          </button>
        </div>
      )}
    </div>
  )
}

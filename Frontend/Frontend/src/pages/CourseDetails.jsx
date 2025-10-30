import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../utils/api'
import { FiClock, FiUsers, FiAward, FiBook, FiCheckCircle, FiCircle } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function CourseDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [course, setCourse] = useState(null)
  const [enrolling, setEnrolling] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCourse()
  }, [id])

  const fetchCourse = async () => {
    try {
      const response = await api.get(`/courses/${id}`)
      setCourse(response.data)
    } catch (error) {
      toast.error('Failed to load course details')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleEnroll = async () => {
    setEnrolling(true)
    try {
      await api.post(`/courses/${id}/enroll`)
      toast.success('Successfully enrolled in course!')
      navigate('/my-courses')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Enrollment failed')
    } finally {
      setEnrolling(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    )
  }

  if (!course) {
    return (
      <div className="text-center py-12">
        <p className="text-lg">Course not found</p>
        <button className="btn btn-primary mt-4" onClick={() => navigate('/courses')}>
          Back to Courses
        </button>
      </div>
    )
  }

  const totalLessons = course.modules?.reduce((total, module) => total + (module.lessons?.length || 0), 0) || 0
  
  const features = [
    { icon: FiClock, text: `${course.duration || 'Self-paced'} duration` },
    { icon: FiBook, text: `${totalLessons} lessons` },
    { icon: FiUsers, text: `${course.enrolledStudents || 0} students` },
    { icon: FiAward, text: 'Certificate of completion' },
  ]

  return (
    <div>
      <button className="btn btn-ghost mb-6" onClick={() => navigate('/courses')}>
        ← Back to Courses
      </button>

      <div className="card bg-base-100 shadow-lg mb-6">
        <div className="card-body">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-shrink-0 lg:w-1/3">
              <img src={course.thumbnail || course.image || 'https://via.placeholder.com/500'} alt={course.title} className="w-full rounded-lg shadow-md" />
            </div>
            
            <div className="flex-1">
              <div className="badge badge-primary badge-lg mb-3">{course.category || 'Uncategorized'}</div>
              <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
              <p className="text-lg mb-4">{course.description}</p>

              <div className="flex flex-wrap gap-4 mb-6">
                {features.map((feature, index) => {
                  const Icon = feature.icon
                  return (
                    <div key={index} className="flex items-center gap-2">
                      <Icon className="w-5 h-5 text-primary" />
                      <span>{feature.text}</span>
                    </div>
                  )
                })}
              </div>

              <div className="flex items-center gap-4 mb-6">
                <div className="avatar">
                  <div className="w-12 rounded-full">
                    <img src="https://ui-avatars.com/api/?name=John+Doe" alt="Instructor" />
                  </div>
                </div>
                <div>
                  <div className="font-semibold">Instructor</div>
                  <div className="text-sm opacity-70">{course.instructor}</div>
                </div>
              </div>

              <div className="divider"></div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-4xl font-bold text-primary">${course.price}</div>
                  <div className="text-sm opacity-70">One-time payment</div>
                </div>
                <button
                  className="btn btn-primary btn-lg"
                  onClick={handleEnroll}
                  disabled={enrolling}
                >
                  {enrolling ? (
                    <>
                      <span className="loading loading-spinner mr-2"></span>
                      Enrolling...
                    </>
                  ) : (
                    'Enroll Now'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="card bg-base-100 shadow mb-6">
        <div className="card-header p-6 border-b">
          <h2 className="text-2xl font-bold">Course Content</h2>
        </div>
        <div className="card-body">
          <div className="space-y-4">
            {course.modules?.map((module, moduleIndex) => (
              <div key={module._id || moduleIndex} className="collapse collapse-arrow bg-base-200">
                <input type="checkbox" />
                <div className="collapse-title text-lg font-semibold">
                  {module.title}
                </div>
                <div className="collapse-content">
                  <div className="space-y-2">
                    {module.lessons?.map((lesson, lessonIndex) => (
                      <div key={lesson._id || lessonIndex} className="flex items-center justify-between p-3 bg-base-100 rounded-lg">
                        <div className="flex items-center gap-3">
                          <FiCircle className="w-5 h-5" />
                          <span>{lesson.title}</span>
                        </div>
                        <span className="text-sm opacity-70">{lesson.duration || '--'}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )) || <p className="text-center py-8 text-base-content/70">No content available yet</p>}
          </div>
        </div>
      </div>

      {/* Requirements */}
      <div className="card bg-base-100 shadow">
        <div className="card-header p-6 border-b">
          <h2 className="text-2xl font-bold">Requirements</h2>
        </div>
        <div className="card-body">
          <ul className="list-disc list-inside space-y-2">
            {course.requirements && course.requirements.length > 0 ? (
              course.requirements.map((req, index) => <li key={index}>{req}</li>)
            ) : (
              <>
                <li>Basic computer skills</li>
                <li>Internet connection</li>
                <li>Willingness to learn</li>
              </>
            )}
          </ul>
        </div>
      </div>
    </div>
  )
}

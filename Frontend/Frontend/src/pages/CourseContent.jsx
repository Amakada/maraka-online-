import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { mockCourses } from '../utils/mockData'
import { FiPlay, FiChevronLeft, FiChevronRight, FiCheck, FiClock } from 'react-icons/fi'
import { mockLessons } from '../utils/mockData'
import toast from 'react-hot-toast'

export default function CourseContent() {
  const { id } = useParams()
  const navigate = useNavigate()
  const course = mockCourses.find(c => c._id === id)
  const [completedLessons, setCompletedLessons] = useState(['l1', 'l2'])
  const [selectedLesson, setSelectedLesson] = useState(mockLessons[0])

  if (!course) {
    return (
      <div className="text-center py-12">
        <p className="text-lg">Course not found</p>
        <button className="btn btn-primary mt-4" onClick={() => navigate('/my-courses')}>
          Back to My Courses
        </button>
      </div>
    )
  }

  const handleCompleteLesson = (lessonId) => {
    if (!completedLessons.includes(lessonId)) {
      setCompletedLessons([...completedLessons, lessonId])
      toast.success('Lesson completed!')
    }
  }

  const progress = (completedLessons.length / mockLessons.length) * 100

  return (
    <div>
      <button className="btn btn-ghost mb-6" onClick={() => navigate('/my-courses')}>
        <FiChevronLeft className="mr-2" />
        Back to My Courses
      </button>

      <div className="mb-6">
        <h1 className="text-4xl font-bold mb-2">{course.title}</h1>
        <div className="flex items-center gap-4">
          <div className="badge badge-primary">{course.category}</div>
          <span className="text-base-content/70">{course.instructor}</span>
        </div>
      </div>

      {/* Progress */}
      <div className="card bg-base-100 shadow mb-6">
        <div className="card-body">
          <div className="flex items-center justify-between mb-2">
            <span className="font-semibold">Overall Progress</span>
            <span className="font-semibold">{Math.round(progress)}%</span>
          </div>
          <progress className="progress progress-primary w-full" value={progress} max="100"></progress>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lesson List */}
        <div className="lg:col-span-1">
          <div className="card bg-base-100 shadow sticky top-6">
            <div className="card-header p-4 border-b">
              <h3 className="font-bold">Course Content</h3>
            </div>
            <div className="card-body p-0">
              <div className="space-y-1">
                {mockLessons.map((lesson, index) => (
                  <div
                    key={lesson._id}
                    className={`p-4 cursor-pointer hover:bg-base-200 transition-colors ${
                      selectedLesson._id === lesson._id ? 'bg-primary/10 border-l-4 border-primary' : ''
                    }`}
                    onClick={() => setSelectedLesson(lesson)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {completedLessons.includes(lesson._id) ? (
                          <FiCheck className="w-5 h-5 text-success" />
                        ) : (
                          <span className="w-5 h-5 flex items-center justify-center border-2 border-base-content/30 rounded-full">
                            <span className="text-xs">{index + 1}</span>
                          </span>
                        )}
                        <div>
                          <div className="font-semibold">{lesson.title}</div>
                          <div className="text-sm text-base-content/70 flex items-center gap-2">
                            <FiClock className="w-3 h-3" />
                            {lesson.duration}
                          </div>
                        </div>
                      </div>
                      {lesson.type === 'video' && <FiPlay className="w-4 h-4" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Lesson Content */}
        <div className="lg:col-span-2">
          <div className="card bg-base-100 shadow">
            <div className="card-body">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">{selectedLesson.title}</h2>
                <button
                  className="btn btn-sm btn-primary"
                  onClick={() => handleCompleteLesson(selectedLesson._id)}
                  disabled={completedLessons.includes(selectedLesson._id)}
                >
                  <FiCheck className="mr-2" />
                  {completedLessons.includes(selectedLesson._id) ? 'Completed' : 'Mark as Complete'}
                </button>
              </div>

              {/* Video Placeholder */}
              <div className="bg-base-200 rounded-lg h-96 flex items-center justify-center mb-6">
                <div className="text-center">
                  <FiPlay className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-base-content/70">Video Player</p>
                  <p className="text-sm text-base-content/50">Duration: {selectedLesson.duration}</p>
                </div>
              </div>

              {/* Lesson Content */}
              <div className="prose max-w-none">
                <p>{selectedLesson.content}</p>
                <p className="mt-4">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt 
                  ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation 
                  ullamco laboris.
                </p>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-6 pt-6 border-t">
                <button className="btn btn-ghost" disabled>
                  <FiChevronLeft className="mr-2" />
                  Previous
                </button>
                <button className="btn btn-primary">
                  Next
                  <FiChevronRight className="ml-2" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

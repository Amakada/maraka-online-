import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../utils/api'
import { FiSearch, FiUsers, FiDollarSign, FiBook } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function Courses() {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)

  const categories = ['All', 'Full Stack Development', 'Data Science', 'Artificial Intelligence', 'Software Development', 'Mobile Development', 'IT & Infrastructure', 'Computer Science', 'Electronics']

  useEffect(() => {
    fetchCourses()
  }, [selectedCategory, searchTerm])

  const fetchCourses = async () => {
    setLoading(true)
    try {
      const response = await api.get('/courses', {
        params: {
          category: selectedCategory,
          search: searchTerm
        }
      })
      setCourses(response.data.courses)
    } catch (error) {
      toast.error('Failed to load courses')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Browse Courses</h1>
        <p className="text-base-content/70">Discover and enroll in courses that interest you</p>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2">
            <FiSearch className="w-5 h-5 text-base-content/50" />
          </span>
          <input
            type="text"
            placeholder="Search courses..."
            className="input input-bordered w-full pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map(category => (
            <button
              key={category}
              className={`btn btn-sm ${selectedCategory === category ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Course Grid */}
      {loading ? (
        <div className="flex justify-center items-center py-12">
          <span className="loading loading-spinner loading-lg"></span>
        </div>
      ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map(course => (
          <div
            key={course._id}
            className="card bg-base-100 shadow hover:shadow-lg transition-all cursor-pointer"
            onClick={() => navigate(`/courses/${course._id}`)}
          >
            <figure className="h-48 overflow-hidden">
              <img src={course.image} alt={course.title} className="w-full h-full object-cover hover:scale-110 transition-transform duration-300" />
            </figure>
            <div className="card-body">
              <div className="badge badge-primary badge-sm mb-2">{course.category}</div>
              <h3 className="card-title text-lg">{course.title}</h3>
              <p className="text-sm text-base-content/70 line-clamp-2 mb-2">{course.description}</p>
              
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">{course.instructor}</span>
                <div className="flex items-center gap-1">
                  <span className="text-yellow-400">★</span>
                  <span className="text-sm">{course.rating}</span>
                </div>
              </div>

              <div className="card-actions justify-between items-center mt-4">
                <div className="flex items-center gap-4 text-sm text-base-content/70">
                  <span className="flex items-center gap-1">
                    <FiBook className="w-4 h-4" />
                    {course.modules?.reduce((total, module) => total + module.lessons?.length || 0, 0) || 0} lessons
                  </span>
                  <span className="flex items-center gap-1">
                    <FiUsers className="w-4 h-4" />
                    {course.enrolledStudents}
                  </span>
                </div>
                <div className="font-bold text-primary text-lg">${course.price}</div>
              </div>

              <button className="btn btn-primary btn-block mt-4">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
      )}

      {!loading && filteredCourses.length === 0 && (
        <div className="text-center py-12">
          <p className="text-lg text-base-content/70">No courses found matching your criteria</p>
        </div>
      )}
    </div>
  )
}

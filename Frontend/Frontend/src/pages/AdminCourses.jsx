import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockCourses } from '../utils/mockData'
import { FiPlus, FiEdit, FiTrash, FiEye, FiSearch } from 'react-icons/fi'

export default function AdminCourses() {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingCourse, setEditingCourse] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    instructor: '',
    category: '',
    level: '',
    price: '',
    duration: '',
    lessons: '',
    image: ''
  })

  const filteredCourses = mockCourses.filter(course =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAddCourse = () => {
    setEditingCourse(null)
    setFormData({
      title: '',
      description: '',
      instructor: '',
      category: '',
      level: '',
      price: '',
      duration: '',
      lessons: '',
      image: ''
    })
    setShowModal(true)
  }

  const handleEditCourse = (course) => {
    setEditingCourse(course)
    setFormData({ ...course })
    setShowModal(true)
  }

  const handleSaveCourse = () => {
    // Handle save logic
    setShowModal(false)
  }

  const handleDeleteCourse = (courseId) => {
    if (confirm('Are you sure you want to delete this course?')) {
      // Handle delete logic
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">Manage Courses</h1>
          <p className="text-base-content/70">Create, edit, and manage courses</p>
        </div>
        <button className="btn btn-primary" onClick={handleAddCourse}>
          <FiPlus className="mr-2" />
          Add New Course
        </button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2">
            <FiSearch className="w-5 h-5 text-base-content/50" />
          </span>
          <input
            type="text"
            placeholder="Search courses..."
            className="input input-bordered w-full max-w-md pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Courses Table */}
      <div className="card bg-base-100 shadow">
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Course</th>
                <th>Instructor</th>
                <th>Category</th>
                <th>Level</th>
                <th>Students</th>
                <th>Price</th>
                <th>Rating</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCourses.map(course => (
                <tr key={course._id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="w-12 h-12 rounded">
                          <img src={course.image} alt={course.title} />
                        </div>
                      </div>
                      <div>
                        <div className="font-semibold">{course.title}</div>
                        <div className="text-sm opacity-70">{course.lessons} lessons</div>
                      </div>
                    </div>
                  </td>
                  <td>{course.instructor}</td>
                  <td>
                    <div className="badge badge-sm">{course.category}</div>
                  </td>
                  <td>
                    <div className="badge badge-sm badge-primary">{course.level}</div>
                  </td>
                  <td>{course.enrolledStudents}</td>
                  <td className="font-semibold">${course.price}</td>
                  <td>
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-400">★</span>
                      {course.rating}
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button
                        className="btn btn-sm btn-ghost"
                        onClick={() => handleEditCourse(course)}
                      >
                        <FiEdit />
                      </button>
                      <button
                        className="btn btn-sm btn-ghost text-error"
                        onClick={() => handleDeleteCourse(course._id)}
                      >
                        <FiTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal modal-open">
          <div className="modal-box max-w-3xl">
            <h3 className="font-bold text-lg mb-4">
              {editingCourse ? 'Edit Course' : 'Add New Course'}
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Course Title</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Instructor</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered"
                  value={formData.instructor}
                  onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
                />
              </div>

              <div className="form-control col-span-2">
                <label className="label">
                  <span className="label-text">Description</span>
                </label>
                <textarea
                  className="textarea textarea-bordered"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Category</span>
                </label>
                <select
                  className="select select-bordered"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  <option value="">Select category</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Full Stack">Full Stack</option>
                  <option value="Design">Design</option>
                  <option value="Data Science">Data Science</option>
                  <option value="Security">Security</option>
                </select>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Level</span>
                </label>
                <select
                  className="select select-bordered"
                  value={formData.level}
                  onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                >
                  <option value="">Select level</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Price</span>
                </label>
                <input
                  type="number"
                  className="input input-bordered"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Duration</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  placeholder="e.g., 8 weeks"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Lessons</span>
                </label>
                <input
                  type="number"
                  className="input input-bordered"
                  value={formData.lessons}
                  onChange={(e) => setFormData({ ...formData, lessons: e.target.value })}
                />
              </div>

              <div className="form-control col-span-2">
                <label className="label">
                  <span className="label-text">Image URL</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                />
              </div>
            </div>

            <div className="modal-action">
              <button className="btn" onClick={() => setShowModal(false)}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={handleSaveCourse}>
                {editingCourse ? 'Update' : 'Create'} Course
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

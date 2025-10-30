import { useState } from 'react'
import { FiSearch, FiEdit, FiTrash, FiMail, FiPhone, FiCalendar } from 'react-icons/fi'

export default function AdminUsers() {
  const [searchTerm, setSearchTerm] = useState('')
  
  const users = [
    {
      _id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      role: 'student',
      enrolledCourses: 3,
      status: 'active',
      joinedDate: '2024-01-15',
      avatar: 'https://ui-avatars.com/api/?name=John+Doe'
    },
    {
      _id: '2',
      name: 'Jane Smith',
      email: 'jane@example.com',
      role: 'student',
      enrolledCourses: 5,
      status: 'active',
      joinedDate: '2024-01-10',
      avatar: 'https://ui-avatars.com/api/?name=Jane+Smith'
    },
    {
      _id: '3',
      name: 'Mike Johnson',
      email: 'mike@example.com',
      role: 'instructor',
      createdCourses: 2,
      status: 'active',
      joinedDate: '2023-12-20',
      avatar: 'https://ui-avatars.com/api/?name=Mike+Johnson'
    },
    {
      _id: '4',
      name: 'Sarah Wilson',
      email: 'sarah@example.com',
      role: 'student',
      enrolledCourses: 1,
      status: 'inactive',
      joinedDate: '2024-01-05',
      avatar: 'https://ui-avatars.com/api/?name=Sarah+Wilson'
    },
  ]

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleEditUser = (userId) => {
    // Handle edit logic
  }

  const handleDeleteUser = (userId) => {
    if (confirm('Are you sure you want to delete this user?')) {
      // Handle delete logic
    }
  }

  const stats = [
    { label: 'Total Users', value: users.length, color: 'primary' },
    { label: 'Students', value: users.filter(u => u.role === 'student').length, color: 'info' },
    { label: 'Instructors', value: users.filter(u => u.role === 'instructor').length, color: 'success' },
    { label: 'Active Users', value: users.filter(u => u.status === 'active').length, color: 'warning' },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Manage Users</h1>
        <p className="text-base-content/70">View and manage all users</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="card bg-base-100 shadow">
            <div className="card-body">
              <p className="text-sm opacity-70">{stat.label}</p>
              <p className="text-3xl font-bold">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2">
            <FiSearch className="w-5 h-5 text-base-content/50" />
          </span>
          <input
            type="text"
            placeholder="Search users..."
            className="input input-bordered w-full max-w-md pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Users Table */}
      <div className="card bg-base-100 shadow">
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Courses</th>
                <th>Status</th>
                <th>Joined Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(user => (
                <tr key={user._id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="w-10 h-10 rounded-full">
                          <img src={user.avatar} alt={user.name} />
                        </div>
                      </div>
                      <div>
                        <div className="font-semibold">{user.name}</div>
                        <div className="text-sm text-base-content/70">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className={`badge ${
                      user.role === 'student' ? 'badge-info' :
                      user.role === 'instructor' ? 'badge-success' :
                      'badge-primary'
                    }`}>
                      {user.role}
                    </div>
                  </td>
                  <td>
                    {user.role === 'student' ? user.enrolledCourses : user.createdCourses}
                  </td>
                  <td>
                    <div className={`badge ${
                      user.status === 'active' ? 'badge-success' : 'badge-error'
                    }`}>
                      {user.status}
                    </div>
                  </td>
                  <td>{user.joinedDate}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button
                        className="btn btn-sm btn-ghost"
                        onClick={() => handleEditUser(user._id)}
                      >
                        <FiEdit />
                      </button>
                      <button
                        className="btn btn-sm btn-ghost text-error"
                        onClick={() => handleDeleteUser(user._id)}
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
    </div>
  )
}

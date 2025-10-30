import { useState, useEffect } from 'react'
import { useAuthStore } from '../store/authStore'
import api from '../utils/api'
import { FiUser, FiMail, FiLock, FiSave, FiEdit2 } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function Profile() {
  const { user, updateUser } = useAuthStore()
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      })
    }
  }, [user])

  const handleSave = async () => {
    setLoading(true)
    try {
      const response = await api.put('/auth/profile', {
        name: formData.name,
        email: formData.email
      })
      
      updateUser(response.data.user)
    setIsEditing(false)
    toast.success('Profile updated successfully!')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile')
    } finally {
      setLoading(false)
    }
  }
  
  const handlePasswordChange = async () => {
    if (formData.newPassword !== formData.confirmPassword) {
      toast.error('Passwords do not match')
      return
    }
    
    setLoading(true)
    try {
      await api.put('/auth/password', {
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword
      })
      
      toast.success('Password changed successfully!')
      setFormData({
        ...formData,
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      })
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to change password')
    } finally {
      setLoading(false)
    }
  }

  const stats = [
    { label: 'Courses Enrolled', value: 3 },
    { label: 'Courses Completed', value: 2 },
    { label: 'Total Hours', value: 24 },
    { label: 'Certificates', value: 1 }
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Profile</h1>
        <p className="text-base-content/70">Manage your account settings</p>
      </div>

      {/* Profile Card */}
      <div className="card bg-base-100 shadow-lg mb-6">
        <div className="card-body">
          <div className="flex items-center gap-6">
            <div className="avatar">
              <div className="w-24 rounded-full">
                <img src={user?.avatar} alt={user?.name} />
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold">{user?.name}</h2>
              <p className="text-base-content/70">{user?.email}</p>
              <div className="badge badge-primary mt-2">{user?.role}</div>
            </div>
            <button
              className="btn btn-primary"
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
              disabled={loading}
            >
              {isEditing ? (
                <>
                  <FiSave className="mr-2" />
                  Save Changes
                </>
              ) : (
                <>
                  <FiEdit2 className="mr-2" />
                  Edit Profile
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Stats */}
        <div className="lg:col-span-2">
          <div className="card bg-base-100 shadow mb-6">
            <div className="card-header p-6 border-b">
              <h3 className="text-xl font-bold">Statistics</h3>
            </div>
            <div className="card-body">
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center p-4 bg-base-200 rounded-lg">
                    <div className="text-3xl font-bold text-primary">{stat.value}</div>
                    <div className="text-sm opacity-70 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Settings */}
          <div className="card bg-base-100 shadow">
            <div className="card-header p-6 border-b">
              <h3 className="text-xl font-bold">Account Settings</h3>
            </div>
            <div className="card-body space-y-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text flex items-center gap-2">
                    <FiUser className="w-4 h-4" />
                    Full Name
                  </span>
                </label>
                <input
                  type="text"
                  className="input input-bordered"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  disabled={!isEditing}
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text flex items-center gap-2">
                    <FiMail className="w-4 h-4" />
                    Email
                  </span>
                </label>
                <input
                  type="email"
                  className="input input-bordered"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  disabled={!isEditing}
                />
              </div>

              {isEditing && (
                <>
                  <div className="divider">Change Password</div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text flex items-center gap-2">
                        <FiLock className="w-4 h-4" />
                        Current Password
                      </span>
                    </label>
                    <input
                      type="password"
                      className="input input-bordered"
                      value={formData.currentPassword}
                      onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">New Password</span>
                    </label>
                    <input
                      type="password"
                      className="input input-bordered"
                      value={formData.newPassword}
                      onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Confirm New Password</span>
                    </label>
                    <input
                      type="password"
                      className="input input-bordered"
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    />
                  </div>

                  <button
                    type="button"
                    className="btn btn-outline btn-block mt-4"
                    onClick={handlePasswordChange}
                    disabled={loading || !formData.newPassword || !formData.currentPassword}
                  >
                    Change Password
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <div className="card bg-base-100 shadow">
            <div className="card-header p-6 border-b">
              <h3 className="text-xl font-bold">Recent Activity</h3>
            </div>
            <div className="card-body">
              <div className="space-y-4">
                {[
                  { title: 'Completed lesson', course: 'Introduction to Web Development', time: '2 hours ago' },
                  { title: 'Started course', course: 'Advanced React Patterns', time: '1 day ago' },
                  { title: 'Earned certificate', course: 'Full Stack MERN', time: '3 days ago' },
                ].map((activity, index) => (
                  <div key={index} className="p-3 bg-base-200 rounded-lg">
                    <div className="font-semibold text-sm">{activity.title}</div>
                    <div className="text-xs opacity-70">{activity.course}</div>
                    <div className="text-xs opacity-50 mt-1">{activity.time}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

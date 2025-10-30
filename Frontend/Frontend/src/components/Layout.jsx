import { Outlet, useNavigate, Link, useLocation } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { FiHome, FiBook, FiUser, FiLogOut, FiMenu, FiSettings, FiShield } from 'react-icons/fi'
import { useState } from 'react'
import Footer from './Footer'

export default function Layout() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout } = useAuthStore()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const isAdmin = user?.role === 'admin'

  const navItems = [
    { path: '/dashboard', icon: FiHome, label: 'Dashboard' },
    { path: '/courses', icon: FiBook, label: 'Courses' },
    { path: '/my-courses', icon: FiBook, label: 'My Courses' },
    { path: '/profile', icon: FiUser, label: 'Profile' },
  ]

  const adminNavItems = [
    { path: '/admin', icon: FiHome, label: 'Dashboard' },
    { path: '/admin/courses', icon: FiBook, label: 'Courses' },
    { path: '/admin/users', icon: FiUser, label: 'Users' },
  ]

  const items = isAdmin ? adminNavItems : navItems

  return (
    <div className="drawer lg:drawer-open">
      <input id="my-drawer-2" type="checkbox" className="drawer-toggle" checked={sidebarOpen} onChange={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="drawer-content flex flex-col">
        {/* Navbar */}
        <div className="navbar bg-base-200 lg:hidden">
          <div className="flex-none">
            <label htmlFor="my-drawer-2" className="btn btn-square btn-ghost">
              <FiMenu className="w-6 h-6" />
            </label>
          </div>
          <div className="flex-1">
            <Link to="/dashboard" className="btn btn-ghost normal-case text-xl">
              <FiBook className="w-6 h-6 mr-2" />
              LMS
            </Link>
          </div>
        </div>

        {/* Page content */}
        <div className="flex flex-col min-h-screen">
          <div className="flex-1 p-4 lg:p-8">
            <Outlet />
          </div>
          <Footer />
        </div>
      </div>

      {/* Sidebar */}
      <div className="drawer-side">
        <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>
        <aside className="w-64 min-h-full bg-base-200">
          <div className="flex flex-col h-full">
            {/* Logo */}
            <div className="p-4 border-b">
              <Link to="/dashboard" className="flex items-center gap-2">
                <FiBook className="w-8 h-8 text-primary" />
                <span className="text-2xl font-bold">LMS</span>
              </Link>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4">
              <ul className="menu">
                {items.map(item => {
                  const Icon = item.icon
                  const isActive = location.pathname === item.path
                  return (
                    <li key={item.path}>
                      <Link 
                        to={item.path} 
                        className={isActive ? 'active' : ''}
                        onClick={() => setSidebarOpen(false)}
                      >
                        <Icon className="w-5 h-5" />
                        {item.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>

            {/* User section */}
            <div className="p-4 border-t">
              <div className="flex items-center gap-3 mb-4">
                <div className="avatar">
                  <div className="w-10 rounded-full">
                    <img src={user?.avatar} alt={user?.name} />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="font-semibold">{user?.name}</div>
                  <div className="text-sm opacity-70">{user?.role}</div>
                </div>
              </div>
              <button onClick={handleLogout} className="btn btn-sm btn-ghost w-full justify-start">
                <FiLogOut className="w-4 h-4 mr-2" />
                Logout
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

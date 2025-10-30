import { Link, useLocation, useNavigate } from 'react-router-dom'
import { FiBook, FiUser, FiMenu, FiX } from 'react-icons/fi'
import { useState } from 'react'
import { useAuthStore } from '../store/authStore'

export default function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { isAuthenticated, user, logout } = useAuthStore()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const isActive = (path) => location.pathname === path

  return (
    <nav className="navbar bg-base-100 shadow-lg sticky top-0 z-50 px-4 md:px-8 backdrop-blur-md bg-opacity-90">
      <div className="navbar-start">
        <Link to="/" className="btn btn-ghost normal-case text-xl">
          <FiBook className="w-8 h-8 text-primary" />
          <span className="ml-2 font-bold hidden sm:inline-block">Maraka Online Academy</span>
        </Link>
      </div>

      {/* Desktop Menu */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-2">
          <li>
            <Link to="/" className={`btn btn-ghost ${isActive('/') && 'btn-active'}`}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/courses" className={`btn btn-ghost ${isActive('/courses') && 'btn-active'}`}>
              Courses
            </Link>
          </li>
          <li>
            <Link to="/about" className={`btn btn-ghost ${isActive('/about') && 'btn-active'}`}>
              About
            </Link>
          </li>
          <li>
            <Link to="/news" className={`btn btn-ghost ${isActive('/news') && 'btn-active'}`}>
              News
            </Link>
          </li>
          <li>
            <Link to="/contact" className={`btn btn-ghost ${isActive('/contact') && 'btn-active'}`}>
              Contact
            </Link>
          </li>
          {isAuthenticated && (
            <>
              {user?.role === 'student' && (
            <>
              <li>
                <Link to="/dashboard" className={`btn btn-ghost ${isActive('/dashboard') && 'btn-active'}`}>
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/my-courses" className={`btn btn-ghost ${isActive('/my-courses') && 'btn-active'}`}>
                  My Courses
                </Link>
              </li>
                </>
              )}
              {user?.role === 'instructor' && (
                <li>
                  <Link to="/instructor" className={`btn btn-ghost ${isActive('/instructor') && 'btn-active'}`}>
                    Instructor Dashboard
                  </Link>
                </li>
              )}
              {user?.role === 'admin' && (
                <li>
                  <Link to="/admin" className={`btn btn-ghost ${isActive('/admin') && 'btn-active'}`}>
                    Admin Panel
                  </Link>
                </li>
              )}
            </>
          )}
        </ul>
      </div>

      {/* Mobile Menu Button */}
      <div className="navbar-end lg:hidden">
        <button
          className="btn btn-ghost"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
        </button>
      </div>

      {/* Desktop Auth Buttons */}
      <div className="navbar-end hidden lg:flex gap-2">
        {isAuthenticated ? (
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost flex items-center gap-2">
              <div className="avatar">
                <div className="w-8 h-8 rounded-full">
                  <img src={user?.avatar} alt={user?.name} />
                </div>
              </div>
              <span className="hidden md:inline-block">{user?.name?.split(' ')[0]}</span>
            </label>
            <ul tabIndex={0} className="dropdown-content menu p-2 shadow-lg bg-base-100 rounded-box w-52 border border-base-300">
              <li><Link to="/profile">Profile</Link></li>
              {user?.role === 'student' && (
                <li><Link to="/dashboard">My Dashboard</Link></li>
              )}
              {user?.role === 'instructor' && (
                <li><Link to="/instructor">Instructor Dashboard</Link></li>
              )}
              {user?.role === 'admin' && (
                <>
                  <li><Link to="/admin">Admin Dashboard</Link></li>
                  <li><Link to="/instructor">Instructor Panel</Link></li>
                </>
              )}
              <li><button onClick={handleLogout}>Logout</button></li>
            </ul>
          </div>
        ) : (
          <>
            <Link to="/login" className="btn btn-ghost">
              Sign In
            </Link>
            <Link to="/register" className="btn btn-primary">
              <FiUser className="w-4 h-4 mr-2" />
              Sign Up
            </Link>
          </>
        )}
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-base-100 shadow-xl lg:hidden z-50">
          <ul className="menu p-4 gap-2">
            <li>
              <Link to="/" className={`btn btn-ghost justify-start ${isActive('/') && 'btn-active'}`} onClick={() => setMobileMenuOpen(false)}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/courses" className={`btn btn-ghost justify-start ${isActive('/courses') && 'btn-active'}`} onClick={() => setMobileMenuOpen(false)}>
                Courses
              </Link>
            </li>
            <li>
              <Link to="/about" className={`btn btn-ghost justify-start ${isActive('/about') && 'btn-active'}`} onClick={() => setMobileMenuOpen(false)}>
                About
              </Link>
            </li>
            <li>
              <Link to="/news" className={`btn btn-ghost justify-start ${isActive('/news') && 'btn-active'}`} onClick={() => setMobileMenuOpen(false)}>
                News
              </Link>
            </li>
            <li>
              <Link to="/contact" className={`btn btn-ghost justify-start ${isActive('/contact') && 'btn-active'}`} onClick={() => setMobileMenuOpen(false)}>
                Contact
              </Link>
            </li>
            {isAuthenticated ? (
              <>
                {user?.role === 'student' && (
              <>
                <li>
                  <Link to="/dashboard" className={`btn btn-ghost justify-start ${isActive('/dashboard') && 'btn-active'}`} onClick={() => setMobileMenuOpen(false)}>
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link to="/my-courses" className={`btn btn-ghost justify-start ${isActive('/my-courses') && 'btn-active'}`} onClick={() => setMobileMenuOpen(false)}>
                    My Courses
                  </Link>
                </li>
                  </>
                )}
                {user?.role === 'instructor' && (
                  <li>
                    <Link to="/instructor" className={`btn btn-ghost justify-start ${isActive('/instructor') && 'btn-active'}`} onClick={() => setMobileMenuOpen(false)}>
                      Instructor Dashboard
                    </Link>
                  </li>
                )}
                {user?.role === 'admin' && (
                  <>
                    <li>
                      <Link to="/admin" className={`btn btn-ghost justify-start ${isActive('/admin') && 'btn-active'}`} onClick={() => setMobileMenuOpen(false)}>
                        Admin Dashboard
                      </Link>
                    </li>
                    <li>
                      <Link to="/instructor" className={`btn btn-ghost justify-start ${isActive('/instructor') && 'btn-active'}`} onClick={() => setMobileMenuOpen(false)}>
                        Instructor Panel
                      </Link>
                    </li>
                  </>
                )}
                <li>
                  <Link to="/profile" className={`btn btn-ghost justify-start ${isActive('/profile') && 'btn-active'}`} onClick={() => setMobileMenuOpen(false)}>
                    Profile
                  </Link>
                </li>
                <li>
                  <button className="btn btn-ghost justify-start text-error" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/login" className="btn btn-primary justify-start" onClick={() => setMobileMenuOpen(false)}>
                    Sign In
                  </Link>
                </li>
                <li>
                  <Link to="/register" className="btn btn-outline justify-start" onClick={() => setMobileMenuOpen(false)}>
                    Sign Up
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      )}
    </nav>
  )
}

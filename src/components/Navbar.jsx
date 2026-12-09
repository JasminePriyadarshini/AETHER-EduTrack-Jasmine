
import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import '../Pages/Dashboard.css'

function Navbar({ role = 'Admin' }) {
  const [profileOpen, setProfileOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(
    document.body.classList.contains('dark-mode')
  )

  const profileRef = useRef(null)
  const navigate = useNavigate()

  const roleTitle =
    role === 'Teacher'
      ? 'Faculty Member'
      : role === 'Student'
        ? 'Student Account'
        : 'Administrator'

  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode)
  }, [darkMode])

  useEffect(() => {
    const closeDropdown = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false)
      }
    }

    document.addEventListener('mousedown', closeDropdown)
    return () => document.removeEventListener('mousedown', closeDropdown)
  }, [])

  const handleLogout = () => {
  localStorage.removeItem('edutrackToken')
  localStorage.removeItem('edutrackUser')

  setProfileOpen(false)
  setDarkMode(false)

  document.body.classList.remove('dark-mode')

  navigate('/login', { replace: true })
}

  return (
    <nav className="top-navbar">

      <div className="navbar-search">
        <span>⌕</span>
        <input
          type="text"
          placeholder="Search anything here..."
        />
      </div>

      <div className="navbar-right">

        <button className="notification" title="Notifications">
          ♧
          <span className="notification-dot"></span>
        </button>

        <div className="profile-wrapper" ref={profileRef}>

          <div
            className={`profile ${profileOpen ? 'profile-active' : ''}`}
            onClick={() => setProfileOpen(!profileOpen)}
          >
            <div className="profile-avatar">👤</div>

            <div className="profile-info">
              <h4>{role}</h4>
              <p>{roleTitle}</p>
            </div>

            <span className="profile-arrow">
              {profileOpen ? '⌃' : '⌄'}
            </span>
          </div>

          {profileOpen && (
            <div className="profile-dropdown">

              <div className="dropdown-user">
                <div className="dropdown-avatar">👤</div>
                <div>
                  <h4>{role}</h4>
                  <p>{roleTitle}</p>
                </div>
              </div>

              <div className="dropdown-divider"></div>

              {/* NIGHT MODE */}

              <button
                className="dropdown-item theme-item"
                onClick={() => setDarkMode(!darkMode)}
              >
                <span className="theme-icon">
                  {darkMode ? '☀️' : '🌙'}
                </span>

                <span className="theme-text">
                  <strong>
                    {darkMode ? 'Light Mode' : 'Night Mode'}
                  </strong>
                  <small>
                    {darkMode
                      ? 'Switch to light appearance'
                      : 'Switch to dark appearance'}
                  </small>
                </span>

                <span className={`theme-switch ${darkMode ? 'switch-on' : ''}`}>
                  <span></span>
                </span>
              </button>

              <div className="dropdown-divider"></div>

              <div className="dropdown-heading">ACCOUNT</div>

              <div className="dropdown-info-item">
                <span>👤</span>
                <div>
                  <strong>My Account</strong>
                  <small>{roleTitle}</small>
                </div>
              </div>

              <div className="dropdown-info-item">
                <span>⚙️</span>
                <div>
                  <strong>Preferences</strong>
                  <small>Manage your experience</small>
                </div>
              </div>

              <div className="dropdown-divider"></div>

              <button
                className="dropdown-item logout-item"
                onClick={handleLogout}
              >
                <span>↪</span>
                <span>Logout</span>
              </button>

            </div>
          )}
        </div>

      </div>
    </nav>
  )
}

export default Navbar

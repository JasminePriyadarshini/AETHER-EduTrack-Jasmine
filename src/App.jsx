
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Pages/App.css'

const API_URL = 'http://localhost:5000'

function App() {
  const navigate = useNavigate()

  const [mode, setMode] = useState('login')
  const [role, setRole] = useState('Admin')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [semester, setSemester] = useState('')

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const switchMode = (nextMode) => {
    setMode(nextMode)
    setError('')
    setSuccess('')
    setShowPassword(false)
    setShowConfirmPassword(false)
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Login failed')
      }

      if (data.user.role.toLowerCase() !== role.toLowerCase()) {
        throw new Error('Selected role does not match your account.')
      }

      localStorage.setItem('edutrackToken', data.token)
      localStorage.setItem('edutrackUser', JSON.stringify(data.user))

      if (role === 'Admin') {
        navigate('/admin-dashboard')
      } else if (role === 'Teacher') {
        navigate('/teacher-dashboard')
      } else {
        navigate('/student-dashboard')
      }
    } catch (err) {
      setError(err.message || 'Unable to connect to server.')
    } finally {
      setLoading(false)
    }
  }

  const handleSignup = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }

    if (!semester) {
      setError('Please select your semester.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/api/auth/student-register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          password,
          semester: Number(semester)
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed')
      }

      setSuccess(
        `Account created successfully! Your roll number is ${data.user.roll_number}. Please sign in.`
      )

      setPassword('')
      setConfirmPassword('')
      setName('')
      setSemester('')
      setMode('login')
    } catch (err) {
      setError(err.message || 'Unable to connect to server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className={`login-page ${mode === 'signup' ? 'signup-mode' : ''}`}>
      <div className="login-container">

        {/* SIDEBAR */}
        <aside className="auth-sidebar">
          <div className="auth-brand">
            <div className="brand-icon">E</div>
            <h2>EduTrack</h2>
            <span>LEARN. TRACK. ACHIEVE.</span>
          </div>

          <div className="auth-navigation">
            <button
              type="button"
              className={mode === 'login' ? 'nav-item active' : 'nav-item'}
              onClick={() => switchMode('login')}
            >
              <span>＋</span> Sign In
            </button>

            <button
              type="button"
              className={mode === 'signup' ? 'nav-item active' : 'nav-item'}
              onClick={() => switchMode('signup')}
            >
              <span>＋</span> Sign Up
            </button>
          </div>

          <div className="sidebar-footer">
            <span>YOUR LEARNING JOURNEY</span>
            <p>Starts here.</p>
          </div>
        </aside>

        {/* AUTH WORKSPACE */}
        <section className="auth-workspace">

          {/* FORM SECTION */}
          <div className="form-section">
            {mode === 'login' ? (
              <div className="form-content">
                <span className="form-eyebrow">WELCOME BACK</span>
                <h1>Welcome!</h1>
                <p className="subtitle">
                  Please sign in to continue your journey.
                </p>

                <div className="role-selector">
                  {['Admin', 'Teacher', 'Student'].map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={role === item ? 'role active' : 'role'}
                      onClick={() => {
                        setRole(item)
                        setError('')
                      }}
                    >
                      {item}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleLogin}>
                  <label htmlFor="login-email">EMAIL ADDRESS</label>
                  <input
                    id="login-email"
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    required
                  />

                  <label htmlFor="login-password">PASSWORD</label>
                  <div className="password-field">
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="current-password"
                      required
                    />
                    <button
                      type="button"
                      className="show-password"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>

                  <div className="form-options">
                    <label className="remember">
                      <input type="checkbox" defaultChecked />
                      Remember me
                    </label>
                    <a href="#forgot">Forgot Password?</a>
                  </div>

                  {error && <p className="login-error">{error}</p>}
                  {success && <p className="login-success">{success}</p>}

                  <button
                    className="sign-in-button"
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? 'SIGNING IN...' : 'SIGN IN  →'}
                  </button>
                </form>

                <p className="mobile-switch">
                  New to EduTrack?{' '}
                  <button type="button" onClick={() => switchMode('signup')}>
                    Create an account
                  </button>
                </p>
              </div>
            ) : (
              <div className="form-content signup-content">
                <span className="form-eyebrow">START YOUR JOURNEY</span>
                <h1>Create Account</h1>
                <p className="subtitle">
                  Join EduTrack and manage your learning journey.
                </p>

                <form onSubmit={handleSignup}>
                  <label htmlFor="signup-name">FULL NAME</label>
                  <input
                    id="signup-name"
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    minLength={2}
                    required
                  />

                  <label htmlFor="signup-email">EMAIL ADDRESS</label>
                  <input
                    id="signup-email"
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    required
                  />

                  <label htmlFor="signup-semester">SEMESTER</label>
                  <select
                    id="signup-semester"
                    value={semester}
                    onChange={(e) => setSemester(e.target.value)}
                    required
                  >
                    <option value="">Select your semester</option>
                    {[1, 2, 3, 4, 5, 6].map((item) => (
                      <option key={item} value={item}>
                        Semester {item}
                      </option>
                    ))}
                  </select>

                  <label htmlFor="signup-password">PASSWORD</label>
                  <div className="password-field">
                    <input
                      id="signup-password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Create a password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      autoComplete="new-password"
                      minLength={8}
                      required
                    />
                    <button
                      type="button"
                      className="show-password"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>

                  <label htmlFor="signup-confirm-password">
                    CONFIRM PASSWORD
                  </label>
                  <div className="password-field">
                    <input
                      id="signup-confirm-password"
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Confirm your password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      autoComplete="new-password"
                      required
                    />
                    <button
                      type="button"
                      className="show-password"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                    >
                      {showConfirmPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>

                  {error && <p className="login-error">{error}</p>}

                  <button
                    className="sign-in-button"
                    type="submit"
                    disabled={loading}
                  >
                    {loading ? 'CREATING ACCOUNT...' : 'CREATE ACCOUNT  →'}
                  </button>
                </form>

                <p className="mobile-switch">
                  Already have an account?{' '}
                  <button type="button" onClick={() => switchMode('login')}>
                    Sign in
                  </button>
                </p>
              </div>
            )}
          </div>

          {/* SLIDING WELCOME PANEL */}
          <div className="welcome-section">
            <div className="welcome-decoration decoration-one"></div>
            <div className="welcome-decoration decoration-two"></div>

            <div className="welcome-content">
              {mode === 'login' ? (
                <>
                  <span className="welcome-label">
                    YOUR CAMPUS. YOUR PROGRESS.
                  </span>
                  <h2>Learning made<br />simpler.</h2>
                  <p>
                    One platform to connect students, teachers and
                    administrators. Track progress and achieve more.
                  </p>
                </>
              ) : (
                <>
                  <span className="welcome-label">WELCOME TO EDUTRACK</span>
                  <h2>Your journey<br />starts here.</h2>
                  <p>
                    Create your student account and stay connected
                    with classes, assignments and academic progress.
                  </p>
                </>
              )}

              
              {/* EDITORIAL ACADEMIC VISUAL */}
              <div className="welcome-visual">
                <div className="editorial-heading">
                  <span>THE EDUTRACK EXPERIENCE</span>
                  <span className="editorial-edition">EST. 2026</span>
                </div>

                <div className="editorial-body">
                  <div className="editorial-number">
                    <span>01</span>
                    <div></div>
                    <span>03</span>
                  </div>

                  <div className="editorial-title">
                    <span>LEARN WITH PURPOSE</span>
                    <h3>Make every<br />semester count<span>.</span></h3>
                  </div>
                </div>

                <div className="editorial-divider"></div>

                <div className="editorial-features">
                  <div>
                    <span>01 / ACADEMICS</span>
                    <strong>Classes & Courses</strong>
                  </div>
                  <div>
                    <span>02 / PROGRESS</span>
                    <strong>Track Performance</strong>
                  </div>
                  <div>
                    <span>03 / CONNECT</span>
                    <strong>Campus Community</strong>
                  </div>
                </div>

                <div className="editorial-footer">
                  <span>LEARN. TRACK. ACHIEVE.</span>
                  <span>ET — 001</span>
                </div>
              </div>




              <button
                type="button"
                className="panel-button"
                onClick={() =>
                  switchMode(mode === 'login' ? 'signup' : 'login')
                }
              >
                {mode === 'login' ? 'JOIN EDUTRACK' : 'BACK TO SIGN IN'}
                <span>→</span>
              </button>
            </div>

            <div className="panel-dots">
              <span className={mode === 'login' ? 'dot active' : 'dot'}></span>
              <span className={mode === 'signup' ? 'dot active' : 'dot'}></span>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default App

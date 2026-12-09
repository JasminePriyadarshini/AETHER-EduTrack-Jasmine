
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import './Pages/App.css'

function App() {
  const navigate = useNavigate()

  const [role, setRole] = useState('Admin')
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()

    setError('')
    setLoading(true)

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email,
          password
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Login failed')
      }

      // Check selected role against database role
      if (data.user.role.toLowerCase() !== role.toLowerCase()) {
        throw new Error('Selected role does not match your account.')
      }

      // Save authentication details
      localStorage.setItem('edutrackToken', data.token)
      localStorage.setItem('edutrackUser', JSON.stringify(data.user))

      // Navigate according to role
      if (role === 'Admin') {
        navigate('/admin-dashboard')
      } else if (role === 'Teacher') {
        navigate('/teacher-dashboard')
      } else {
        navigate('/student-dashboard')
      }

    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="login-page">
      <div className="login-container">

        <section className="welcome-section">
          <img
            src="/edutrack-left-panel.png"
            alt="EduTrack Learning Illustration"
            className="welcome-image"
          />
        </section>

        <section className="form-section">
          <h1>WELCOME!</h1>
          <p className="subtitle">Please sign in to continue</p>

          <div className="role-selector">
            {['Admin', 'Teacher', 'Student'].map((item) => (
              <button
                key={item}
                type="button"
                className={role === item ? 'role active' : 'role'}
                onClick={() => setRole(item)}
              >
                {item === 'Admin' && '♟'}
                {item === 'Teacher' && '👨🏻‍🏫'}
                {item === 'Student' && '🎓'}
                {' '}{item}
              </button>
            ))}
          </div>

          <form onSubmit={handleLogin}>
            <label htmlFor="email">EMAIL</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label htmlFor="password">PASSWORD</label>

            <div className="password-field">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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

            {error && (
              <p className="login-error" role="alert">
                {error}
              </p>
            )}

            <button
              className="sign-in-button"
              type="submit"
              disabled={loading}
            >
              {loading ? 'SIGNING IN...' : 'SIGN IN »'}
            </button>
          </form>

          <p className="bottom-text">
            LEARN. TRACK. ACHIEVE.
          </p>
        </section>

      </div>
    </main>
  )
}

export default App

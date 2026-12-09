
const pool = require('../config/db')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

// LOGIN CONTROLLER
const login = async (req, res) => {
  console.log('LOGIN API HIT')
  try {
    const { email, password } = req.body

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      })
    }

    // Find user
    const result = await pool.query(
      `SELECT user_id, name, email, password_hash, role, status
       FROM users
       WHERE email = $1`,
      [email]
    )

    if (result.rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      })
    }

    const user = result.rows[0]

    // Check account status
    if (user.status !== 'Active') {
      return res.status(403).json({
        success: false,
        message: 'Your account is inactive'
      })
    }

    // Verify password
    const isMatch = await bcrypt.compare(
      password,
      user.password_hash
    )

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      })
    }

    // Generate JWT token
    const token = jwt.sign(
      {
        user_id: user.user_id,
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    )

    return res.status(200).json({
      success: true,
      message: 'Login successful!',
      token,
      user: {
        id: user.user_id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    })

  } catch (error) {
    console.error('LOGIN ERROR DETAILS:', error)

    return res.status(500).json({
      success: false,
      message: 'Internal server error'
    })
  }
}

module.exports = { login }

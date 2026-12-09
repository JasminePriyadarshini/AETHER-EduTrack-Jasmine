
require('dotenv').config()

const express = require('express')
const cors = require('cors')

const app = express()

// Allowed frontend origins
const allowedOrigins = [
  'http://localhost:5173',
  'https://aether-edutrack-26.vercel.app'
]

// CORS Middleware
app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true)
    } else {
      callback(new Error('Not allowed by CORS'))
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))

app.use(express.json())

// Database
require('./config/db')

// Routes
const healthRoutes = require('./routes/healthRoutes')
const authRoutes = require('./routes/authRoutes')
const studentRoutes = require('./routes/studentRoutes')
const courseRoutes = require('./routes/courseRoutes')
const teacherRoutes = require('./routes/teacherRoutes')

// Home Route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'EduTrack API is running!'
  })
})

// API Routes
app.use('/api/health', healthRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/students', studentRoutes)
app.use('/api/courses', courseRoutes)
app.use('/api/teachers', teacherRoutes)

// Start Server
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`EduTrack server running on port ${PORT}`)
})

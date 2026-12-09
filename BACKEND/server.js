
require('dotenv').config()

const express = require('express')
const cors = require('cors')

const app = express()

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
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

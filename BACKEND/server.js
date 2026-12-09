
require('dotenv').config()

const express = require('express')
const cors = require('cors')

const app = express()

const allowedOrigins = [
  'http://localhost:5173',
  'https://aether-edutrack-26.vercel.app',
  'https://edutrack-aoe2.onrender.com'
]

app.use(cors({
  origin: allowedOrigins,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))

app.use(express.json())

require('./config/db')

const healthRoutes = require('./routes/healthRoutes')
const authRoutes = require('./routes/authRoutes')
const studentRoutes = require('./routes/studentRoutes')
const courseRoutes = require('./routes/courseRoutes')
const teacherRoutes = require('./routes/teacherRoutes')

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'EduTrack API is running!'
  })
})

app.use('/api/health', healthRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/students', studentRoutes)
app.use('/api/courses', courseRoutes)
app.use('/api/teachers', teacherRoutes)

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`EduTrack server running on port ${PORT}`)
})

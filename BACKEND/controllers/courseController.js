
const pool = require('../config/db')

// GET COURSES
const getCourses = async (req, res) => {
  try {
    let query = `
      SELECT
        c.course_id,
        c.course_name,
        c.semester,
        c.description,
        c.credits,
        c.teacher_id,
        COUNT(DISTINCT e.enrolment_id)::int AS students
      FROM courses c
      LEFT JOIN enrolments e ON e.course_id = c.course_id
    `

    const values = []

    // Teacher sees only assigned courses
    if (req.user.role === 'Teacher') {
      query += `
        WHERE c.teacher_id = (
          SELECT teacher_id
          FROM teachers
          WHERE user_id = $1
        )
      `
      values.push(req.user.user_id)
    }

    query += `
      GROUP BY c.course_id
      ORDER BY c.semester, c.course_id
    `

    const result = await pool.query(query, values)

    const courses = result.rows.map(course => {
      const details = (course.description || '').split(' - ')

      return {
        id: course.course_id,
        semester: course.semester,
        name: course.course_name,
        code: details[0] || '',
        teacher: details.slice(1).join(' - ') || 'Unassigned',
        teacherId: course.teacher_id,
        credits: course.credits,
        students: course.students
      }
    })

    return res.status(200).json({
      success: true,
      count: courses.length,
      courses
    })

  } catch (error) {
    console.error('Get Courses Error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to fetch courses'
    })
  }
}

// ADD COURSE
const addCourse = async (req, res) => {
  try {
    const { name, code, teacher, credits, semester } = req.body

    const semesterNumber = Number(semester)
    const creditNumber = Number(credits)

    if (
      !name || !code || !teacher ||
      !Number.isInteger(semesterNumber) ||
      semesterNumber < 1 || semesterNumber > 6 ||
      !Number.isInteger(creditNumber) ||
      creditNumber < 1
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please enter valid course details'
      })
    }

    const teacherResult = await pool.query(
      'SELECT teacher_id FROM teachers WHERE teacher_id = $1',
      [1]
    )

    if (!teacherResult.rows.length) {
      return res.status(400).json({
        success: false,
        message: 'No teacher profile is available'
      })
    }

    const result = await pool.query(
      `INSERT INTO courses
       (course_name, semester, description, credits, teacher_id)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING course_id`,
      [
        name.trim(),
        semesterNumber,
        `${code.trim()} - ${teacher.trim()}`,
        creditNumber,
        1
      ]
    )

    return res.status(201).json({
      success: true,
      message: 'Course added successfully',
      id: result.rows[0].course_id
    })

  } catch (error) {
    console.error('Add Course Error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to add course'
    })
  }
}

// UPDATE COURSE
const updateCourse = async (req, res) => {
  try {
    const courseId = Number(req.params.id)
    const { name, code, teacher, credits, semester } = req.body

    const semesterNumber = Number(semester)
    const creditNumber = Number(credits)

    if (
      !Number.isInteger(courseId) || courseId < 1 ||
      !name || !code || !teacher ||
      !Number.isInteger(semesterNumber) ||
      semesterNumber < 1 || semesterNumber > 6 ||
      !Number.isInteger(creditNumber) ||
      creditNumber < 1
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid course details'
      })
    }

    const result = await pool.query(
      `UPDATE courses
       SET course_name = $1,
           semester = $2,
           description = $3,
           credits = $4
       WHERE course_id = $5
       RETURNING course_id`,
      [
        name.trim(),
        semesterNumber,
        `${code.trim()} - ${teacher.trim()}`,
        creditNumber,
        courseId
      ]
    )

    if (!result.rows.length) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      })
    }

    return res.json({
      success: true,
      message: 'Course updated successfully'
    })

  } catch (error) {
    console.error('Update Course Error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to update course'
    })
  }
}

// DELETE COURSE
const deleteCourse = async (req, res) => {
  try {
    const courseId = Number(req.params.id)

    if (!Number.isInteger(courseId) || courseId < 1) {
      return res.status(400).json({
        success: false,
        message: 'Invalid course ID'
      })
    }

    const result = await pool.query(
      'DELETE FROM courses WHERE course_id = $1 RETURNING course_id',
      [courseId]
    )

    if (!result.rows.length) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      })
    }

    return res.json({
      success: true,
      message: 'Course deleted successfully'
    })

  } catch (error) {
    console.error('Delete Course Error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to delete course. Check whether students are enrolled.'
    })
  }
}

module.exports = {
  getCourses,
  addCourse,
  updateCourse,
  deleteCourse
}

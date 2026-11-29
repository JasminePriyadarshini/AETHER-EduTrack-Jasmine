# EduTrack
### API Blueprint | Week 02

> **Project:** EduTrack – Student Learning & Performance Management System  
> **Purpose:** API planning for backend development  
> **Backend:** Node.js + Express  
> **Database:** PostgreSQL

---

## 01 | API Overview

The EduTrack API will connect the frontend dashboards with the backend database. It will handle authentication, student and teacher records, courses, attendance, assignments and academic marks.

**Base URL (planned):**
`/api/v1`

---

## 02 | Authentication & Access

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/login` | Authenticate user |
| POST | `/auth/logout` | End user session |
| GET | `/auth/profile` | Get logged-in user profile |

**Access:** Admin, Teacher and Student

---

## 03 | Student Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/students` | View all students |
| GET | `/students/:id` | View student details |
| POST | `/students` | Add a new student |
| PUT | `/students/:id` | Update student information |
| DELETE | `/students/:id` | Remove a student record |

**Access:** Admin

---

## 04 | Teacher Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/teachers` | View all teachers |
| GET | `/teachers/:id` | View teacher profile |
| POST | `/teachers` | Add a teacher |
| PUT | `/teachers/:id` | Update teacher details |
| DELETE | `/teachers/:id` | Remove teacher record |

**Access:** Admin

---

## 05 | Course Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/courses` | View all courses |
| GET | `/courses/:id` | View course details |
| POST | `/courses` | Create a course |
| PUT | `/courses/:id` | Update course |
| DELETE | `/courses/:id` | Delete a course |
| GET | `/courses/:id/students` | View enrolled students |

**Access:** Admin, Teacher, Student (role-based)

---

## 06 | Enrolment Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/enrolments` | View enrolments |
| POST | `/enrolments` | Enrol a student |
| PUT | `/enrolments/:id` | Update enrolment |
| DELETE | `/enrolments/:id` | Remove enrolment |

**Access:** Admin

---

## 07 | Attendance Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/attendance` | Mark attendance |
| GET | `/attendance` | View attendance records |
| GET | `/attendance/student/:id` | View student attendance |
| PUT | `/attendance/:id` | Update attendance record |

**Access:** Teacher, Admin (view)

---

## 08 | Assignment Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/assignments` | View assignments |
| POST | `/assignments` | Create assignment |
| GET | `/assignments/:id` | View assignment details |
| PUT | `/assignments/:id` | Update assignment |
| DELETE | `/assignments/:id` | Delete assignment |

**Access:** Teacher, Student (view)

---

## 09 | Submission Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/submissions` | Submit assignment |
| GET | `/submissions` | View submissions |
| GET | `/submissions/:id` | View submission details |
| PUT | `/submissions/:id` | Update submission |

**Access:** Student, Teacher (view)

---

## 10 | Marks & Evaluation

| Method | Endpoint | Description |
|---|---|---|
| POST | `/marks` | Enter marks |
| GET | `/marks` | View marks |
| GET | `/marks/student/:id` | View student's marks |
| PUT | `/marks/:id` | Update marks |
| GET | `/performance/:id` | View academic performance |

**Access:** Teacher, Student (view), Admin (monitor)

---

## 11 | Dashboard Data

| Method | Endpoint | Description |
|---|---|---|
| GET | `/dashboard/admin` | Admin dashboard statistics |
| GET | `/dashboard/teacher` | Teacher dashboard data |
| GET | `/dashboard/student` | Student dashboard data |

---

## 12 | Response & Error Handling

| Status Code | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Record created |
| 400 | Invalid request |
| 401 | Unauthorized access |
| 403 | Permission denied |
| 404 | Record not found |
| 500 | Server error |

---

## 13 | API Workflow

Frontend Request → Express Router → Controller → Database → Response → Frontend

---

> **Development Note:** All endpoints listed above are planned endpoints. Their implementation will begin during the backend development phase.

---

### Planned Technology Stack
- **Frontend:** React
- **Backend:** Node.js + Express
- **Database:** PostgreSQL
- **API Style:** REST API

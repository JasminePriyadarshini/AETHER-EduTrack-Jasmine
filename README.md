 <div align="center">
  <h1>🎓 EduTrack - Student Management System</h1>
  <p><b>A smarter way to manage academic activities.</b></p>
</div>

<p align="center">
  <img src="https://img.shields.io/badge/Project-EduTrack-8A63D2?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Status-In%20Development-orange?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Cohort-AETHER%2003-blueviolet?style=for-the-badge" />
</p>

## 💜 About The Project

**EduTrack** is a modern Student Management System designed to bring students, teachers, and administrators together through one centralized digital platform.

It simplifies academic operations by connecting student records, courses, attendance, assignments, and academic performance in one organized environment.

## ✨ Features

- Centralized academic management
- Role-based Admin, Teacher, and Student dashboards
- User authentication and authorization
- Student and Teacher management
- Course management
- Attendance tracking
- Assignment management
- Marks and Grades
- Reports and Analytics
- Protected backend APIs

## 🧩 User Roles

| Admin | Teacher | Student |
|---|---|---|
| Manage users | View assigned classes | Access personal profile |
| Organize courses | Record attendance | View enrolled courses |
| Monitor records | Manage assignments | Track attendance |
| Access reports | Update marks | Check grades |

## 🔐 Authentication & Security

- Login using email and password
- Password hashing using bcrypt
- JWT-based authentication
- Token verification middleware
- Role-based authorization
- Protected API endpoints
- Admin-only user creation
- Student registration
- Duplicate email validation
- Token expiration

## 🗄️ Database Structure

EduTrack uses PostgreSQL with the following main tables:

| Table | Purpose |
|---|---|
| Users | Authentication and user accounts |
| Students | Student profile information |
| Teachers | Teacher profile information |
| Courses | Course details |
| Enrollments | Student course enrollment |
| Attendance | Attendance records |
| Assignments | Assignment information |
| Submissions | Student assignment submissions |
| Marks | Student academic marks |

Student and Teacher records are connected with user accounts through `user_id`.

## ⚡ Core Modules

| Module | Description |
|---|---|
| Authentication | Login and role-based access |
| User Management | Student and Teacher accounts |
| Course Management | Course organization |
| Attendance | Attendance tracking |
| Assignments | Assignment creation and tracking |
| Marks & Grades | Academic performance |
| Reports | Academic insights |

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| Authentication | JWT, bcrypt |
| API Testing | Postman |
| Version Control | Git, GitHub |

## 🧪 API Testing

Authentication and authorization APIs are being tested using Postman.

Testing areas include:

- Successful and failed login
- JWT token generation
- Protected profile access
- Admin, Teacher, and Student role access
- Unauthorized access handling
- Invalid token handling
- Duplicate email validation
- Student registration

## 🚀 Project Status

EduTrack is currently under development as part of the **AETHER Cohort 03** project.

Week 4 focuses on backend authentication, JWT security, role-based permissions, protected APIs, and integration with the React frontend.

## 👩‍💻 Developer

**Jasmine Priyadarshini**

AETHER Cohort 03 | EduTrack Project
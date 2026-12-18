# EduTrack | Student Management System

<p align="center">
  <img src="https://img.shields.io/badge/EduTrack-Student%20Management-8A63D2?style=for-the-badge" />
  <img src="https://img.shields.io/badge/AETHER-Cohort%2003-9370DB?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Status-Development-orange?style=for-the-badge" />
</p>

<p align="center">
  A web-based platform for managing student records, courses, attendance and academic activities.
</p>

---

## About

EduTrack is a Student Management System developed to simplify academic record management for colleges and educational institutions.

The application provides separate dashboards for administrators, teachers and students. Each role has access to features based on its permissions.

The main goal of this project is to bring commonly used academic activities into one place instead of managing them across separate records and systems.

This project is being developed as part of the **AETHER Cohort 03** program.

## Project Overview

EduTrack follows a client-server architecture.

- The frontend provides the user interface and role-based dashboards.
- The backend handles API requests, authentication and application logic.
- PostgreSQL stores user accounts, student records, courses and academic information.

## Features

### Authentication and Authorization
- Login using email and password.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected backend routes.
- Role-based access control.
- Admin-only account creation.
- Student registration.
- Duplicate email validation.
- Token expiration handling.

### Admin Dashboard
- Manage student accounts.
- Manage teacher accounts.
- Add and update courses.
- View academic records.
- Manage course information.

### Teacher Dashboard
- View assigned courses.
- Access relevant student information.
- Manage attendance records.
- Handle assignments.
- Update student marks.

### Student Dashboard
- View personal profile.
- Access enrolled courses.
- Check attendance.
- View assignments.
- Check marks and grades.

## Technology Stack

### Frontend

<p align="left">
  <img src="https://skillicons.dev/icons?i=html,css,js,react,vite,bootstrap" />
</p>

| Technology | Purpose |
|---|---|
| HTML5 | Page structure |
| CSS3 | Styling and layouts |
| JavaScript | Application logic |
| React.js | Component-based UI |
| Vite | Development server and build tool |
| Bootstrap | Responsive components |

### Backend

<p align="left">
  <img src="https://skillicons.dev/icons?i=nodejs,express" />
</p>

| Technology | Purpose |
|---|---|
| Node.js | Server-side runtime |
| Express.js | REST API development |
| JWT | Authentication |
| Bcrypt.js | Password hashing |

### Database

<p align="left">
  <img src="https://skillicons.dev/icons?i=postgres" />
</p>

| Technology | Purpose |
|---|---|
| PostgreSQL | Relational database |
| SQL | Data queries and operations |

### Development Tools

<p align="left">
  <img src="https://skillicons.dev/icons?i=git,github,vscode,postman,vercel" />
</p>

- Visual Studio Code
- Git and GitHub
- Thunder Client for API testing
- Vercel for frontend deployment
- Render for backend deployment

## User Roles and Permissions

| Feature | Admin | Teacher | Student |
|---|:---:|:---:|:---:|
| Login | ✓ | ✓ | ✓ |
| View dashboard | ✓ | ✓ | ✓ |
| Manage students | ✓ | - | - |
| Manage teachers | ✓ | - | - |
| Manage courses | ✓ | - | - |
| View assigned courses | ✓ | ✓ | - |
| View personal profile | ✓ | ✓ | ✓ |
| Access attendance | ✓ | ✓ | ✓ |
| View marks | ✓ | ✓ | ✓ |

Access to individual features is controlled through backend authorization.

## Database Design

EduTrack uses PostgreSQL for storing application data.

The main database tables include:

| Table | Description |
|---|---|
| users | Login credentials, roles and account status |
| students | Student profile and academic details |
| teachers | Teacher profile information |
| courses | Course names, semesters and assignments |
| enrollments | Student course enrollment records |
| attendance | Attendance information |
| assignments | Assignment details |
| submissions | Student assignment submissions |
| marks | Academic marks |

The `users` table is connected to the `students` and `teachers` tables through `user_id`.

Course assignments are maintained using `teacher_id`.

## Backend API Structure

The backend provides REST API endpoints for the application's main modules.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/register` | Admin account creation |
| POST | `/api/auth/student-register` | Student registration |
| GET | `/api/auth/me` | Current user profile |
| GET | `/api/auth/admin` | Admin authorization |
| GET | `/api/auth/teacher` | Teacher authorization |
| GET | `/api/auth/student` | Student authorization |
| GET | `/api/students` | Fetch student records |
| GET | `/api/students/profile/:id` | Fetch student profile |
| GET | `/api/courses` | Fetch accessible courses |

Protected endpoints require a valid JWT in the Authorization header.

## Security Implementation

Security is handled at the backend level.

- Passwords are stored as bcrypt hashes.
- JWT tokens are verified through middleware.
- Role-based middleware restricts access to protected routes.
- Students can access only their own profile through the student profile endpoint.
- Teachers receive courses assigned to their teacher account.
- Admin-only operations are protected by authorization middleware.
- Duplicate email addresses are rejected.

## API Testing

API endpoints are tested using **Thunder Client** in Visual Studio Code.

Testing includes:

| Test Case | Expected Response |
|---|---|
| Successful login | 200 OK |
| Invalid login credentials | 401 Unauthorized |
| Duplicate email | 409 Conflict |
| Missing authentication token | 401 Unauthorized |
| Unauthorized role access | 403 Forbidden |
| Student accessing another profile | 403 Forbidden |
| Valid profile request | 200 OK |
| Invalid resource ID | 400 Bad Request |

## Project Structure

The project is divided into frontend and backend folders.

```text
EDUTRACK/
│
├── BACKEND/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── studentController.js
│   │   ├── courseController.js
│   │   └── studentDashboardController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── studentRoutes.js
│   │   └── courseRoutes.js
│   ├── .env
│   └── server.js
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── assets/
│   ├── App.jsx
│   └── main.jsx
│
├── package.json
└── README.md
```

*Note: This is an overview of the main project files. The actual folder structure may contain additional files.*

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/JasminePriyadarshini/AETHER-EduTrack-Jasmine.git
```

### 2. Open the project

```bash
cd AETHER-EduTrack-Jasmine
```

### 3. Install frontend dependencies

```bash
npm install
```

### 4. Start the frontend

```bash
npm run dev
```

### 5. Set up the backend

Open another terminal:

```bash
cd BACKEND
npm install
```

Create a `.env` file inside the BACKEND folder.

### 6. Configure environment variables

```env
PORT=5000

DB_USER=postgres
DB_HOST=localhost
DB_NAME=edutrack
DB_PASSWORD=your_password
DB_PORT=5432

JWT_SECRET=your_secret_key
```

Use your own local PostgreSQL credentials and a private JWT secret. Never commit `.env` to GitHub.

### 7. Start the backend

```bash
npm run dev
```

Frontend: `http://localhost:5173/`

Backend: `http://localhost:5000/`

## Screenshots

Screenshots of the application can be added here.

| Login Page | Admin Dashboard |
|---|---|
| Add login screenshot | Add admin dashboard screenshot |

| Teacher Dashboard | Student Dashboard |
|---|---|
| Add teacher screenshot | Add student screenshot |

## Current Development Status

EduTrack is being developed in stages.

Current development work includes:

- Frontend dashboard development.
- Backend REST API implementation.
- PostgreSQL database integration.
- Authentication and JWT verification.
- Role-based authorization.
- Student and teacher profile handling.
- Teacher-wise course filtering.
- API testing and error handling.

Additional improvements and integration work are ongoing.

## Future Improvements

- More detailed reports and analytics.
- Improved assignment submission workflow.
- Enhanced attendance reporting.
- Additional dashboard insights.
- Further UI and accessibility improvements.

## Developer

**Jasmine Priyadarshini**

BCA Student | AETHER Cohort 03

GitHub: [JasminePriyadarshini](https://github.com/JasminePriyadarshini)

---

<p align="center">
  Developed as part of the AETHER Cohort 03 project.
</p>

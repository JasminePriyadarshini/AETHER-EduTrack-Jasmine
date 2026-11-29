# EduTrack Database Table List

## 1. Users
- user_id (PK)
- full_name
- email
- password
- role
- created_at

## 2. Students
- student_id (PK)
- user_id (FK)
- student_code
- semester
- enrollment_year

## 3. Teachers
- teacher_id (PK)
- user_id (FK)
- employee_code
- department

## 4. Courses
- course_id (PK)
- course_name
- course_code
- semester
- teacher_id (FK)
- description

## 5. Enrolments
- enrolment_id (PK)
- student_id (FK)
- course_id (FK)
- enrolment_date
- status

## 6. Attendance
- attendance_id (PK)
- enrolment_id (FK)
- attendance_date
- status
- marked_by (FK)

## 7. Assignments
- assignment_id (PK)
- course_id (FK)
- teacher_id (FK)
- title
- description
- due_date
- max_marks

## 8. Submissions
- submission_id (PK)
- assignment_id (FK)
- student_id (FK)
- submission_file
- submitted_at
- status

## 9. Marks
- mark_id (PK)
- student_id (FK)
- course_id (FK)
- assignment_id (FK)
- teacher_id (FK)
- assessment_name
- obtained_marks
- max_marks
- remarks
- recorded_at

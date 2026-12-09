
import DashboardLayout from './DashboardLayout'
import './MyClasses.css'

const teacherClasses = [
  {
    id: 1,
    subject: 'Java Programming',
    code: 'BCA-301',
    semester: 'Semester 3',
    students: 60,
    time: 'Monday · 10:00 AM',
    room: 'Lab 01',
    progress: 85,
    icon: '☕',
    color: 'purple'
  },
  {
    id: 2,
    subject: 'Data Structures',
    code: 'BCA-302',
    semester: 'Semester 2',
    students: 55,
    time: 'Tuesday · 11:30 AM',
    room: 'Room 105',
    progress: 92,
    icon: '⌘',
    color: 'pink'
  },
  {
    id: 3,
    subject: 'Web Technology',
    code: 'BCA-303',
    semester: 'Semester 1',
    students: 65,
    time: 'Wednesday · 09:00 AM',
    room: 'Lab 02',
    progress: 78,
    icon: '🌐',
    color: 'blue'
  },
  {
    id: 4,
    subject: 'Operating Systems',
    code: 'BCA-304',
    semester: 'Semester 4',
    students: 58,
    time: 'Thursday · 12:00 PM',
    room: 'Room 202',
    progress: 88,
    icon: '⚙️',
    color: 'orange'
  },
  {
    id: 5,
    subject: 'Computer Networks',
    code: 'BCA-305',
    semester: 'Semester 5',
    students: 48,
    time: 'Friday · 10:30 AM',
    room: 'Lab 03',
    progress: 90,
    icon: '🔗',
    color: 'pink'
  },
  {
    id: 6,
    subject: 'Python Programming',
    code: 'BCA-306',
    semester: 'Semester 2',
    students: 52,
    time: 'Friday · 01:00 PM',
    room: 'Lab 01',
    progress: 82,
    icon: '🐍',
    color: 'purple'
  }
]

const studentClasses = [
  {
    id: 1,
    subject: 'Java Programming',
    code: 'BCA-301',
    semester: 'Semester 3',
    faculty: 'Jasmine',
    time: 'Monday · 10:00 AM',
    room: 'Lab 01',
    progress: 85,
    icon: '☕',
    color: 'purple'
  },
  {
    id: 2,
    subject: 'Data Structures',
    code: 'BCA-302',
    semester: 'Semester 3',
    faculty: 'Simran',
    time: 'Tuesday · 11:30 AM',
    room: 'Room 105',
    progress: 92,
    icon: '⌘',
    color: 'pink'
  },
  {
    id: 3,
    subject: 'Web Technology',
    code: 'BCA-303',
    semester: 'Semester 3',
    faculty: 'Eva',
    time: 'Wednesday · 09:00 AM',
    room: 'Lab 02',
    progress: 78,
    icon: '🌐',
    color: 'blue'
  },
  {
    id: 4,
    subject: 'Operating Systems',
    code: 'BCA-304',
    semester: 'Semester 3',
    faculty: 'Ipsita',
    time: 'Thursday · 12:00 PM',
    room: 'Room 202',
    progress: 88,
    icon: '⚙️',
    color: 'orange'
  },
  {
    id: 5,
    subject: 'Mathematics',
    code: 'BCA-305',
    semester: 'Semester 3',
    faculty: 'Santosh',
    time: 'Friday · 10:30 AM',
    room: 'Room 108',
    progress: 90,
    icon: '📐',
    color: 'pink'
  },
  {
    id: 6,
    subject: 'Computer Organization',
    code: 'BCA-306',
    semester: 'Semester 3',
    faculty: 'Jayanti',
    time: 'Saturday · 09:30 AM',
    room: 'Room 203',
    progress: 82,
    icon: '💻',
    color: 'purple'
  }
]

function MyClasses({ role = 'Student' }) {
  const isTeacher = role === 'Teacher'

  const classes = isTeacher ? teacherClasses : studentClasses

  const totalStudents = teacherClasses.reduce(
    (total, item) => total + item.students,
    0
  )

  return (
    <DashboardLayout role={role}>
      <div className="my-classes-page">

        {/* HEADER */}
        <div className="my-classes-header">
          <div>
            <span className="classes-eyebrow">
              ACADEMIC OVERVIEW
            </span>

            <h1>My Classes</h1>

            <p>
              {isTeacher
                ? 'Manage your assigned classes and track your students.'
                : 'Explore your enrolled subjects and learning progress.'}
            </p>
          </div>

          <div className="classes-header-icon">
            📚
          </div>
        </div>

        {/* STATS */}
        <div className="classes-stats">

          <div className="classes-stat-card">
            <span>📖</span>
            <div>
              <h2>{classes.length}</h2>
              <p>
                {isTeacher ? 'Assigned Classes' : 'Enrolled Subjects'}
              </p>
            </div>
          </div>

          <div className="classes-stat-card">
            <span>{isTeacher ? '👥' : '👩‍🏫'}</span>
            <div>
              <h2>{isTeacher ? totalStudents : '06'}</h2>
              <p>
                {isTeacher ? 'Total Students' : 'Faculty Members'}
              </p>
            </div>
          </div>

          <div className="classes-stat-card">
            <span>📅</span>
            <div>
              <h2>06</h2>
              <p>Weekly Classes</p>
            </div>
          </div>

        </div>

        {/* SECTION HEADING */}
        <div className="classes-section-heading">
          <div>
            <h2>
              {isTeacher ? 'Assigned Classes' : 'Enrolled Subjects'}
            </h2>

            <p>
              {isTeacher
                ? 'Your teaching schedule and class details.'
                : 'Your current semester subject details.'}
            </p>
          </div>

          <span className="classes-count">
            {classes.length} Classes
          </span>
        </div>

        {/* CLASS CARDS */}
        <div className="classes-grid">

          {classes.map((item) => (
            <div className="class-card" key={item.id}>

              <div className={`class-card-top ${item.color}`}>
                <div className="class-subject-icon">
                  {item.icon}
                </div>

                <span className="class-code">
                  {item.code}
                </span>
              </div>

              <div className="class-card-body">

                <span className="class-semester">
                  {item.semester}
                </span>

                <h3>{item.subject}</h3>

                <div className="class-info">

                  <p>
                    <span>{isTeacher ? '👥' : '👩‍🏫'}</span>
                    {isTeacher
                      ? `${item.students} Students`
                      : item.faculty}
                  </p>

                  <p>
                    <span>🕒</span>
                    {item.time}
                  </p>

                  <p>
                    <span>📍</span>
                    {item.room}
                  </p>

                  {isTeacher && (
                    <p>
                      <span>🎓</span>
                      BCA Department
                    </p>
                  )}

                </div>

                <div className="class-progress-heading">
                  <span>
                    {isTeacher ? 'Class Attendance' : 'Subject Progress'}
                  </span>

                  <strong>{item.progress}%</strong>
                </div>

                <div className="class-progress-track">
                  <div
                    className="class-progress-fill"
                    style={{ width: `${item.progress}%` }}
                  />
                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </DashboardLayout>
  )
}

export default MyClasses

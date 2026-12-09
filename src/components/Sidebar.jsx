
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  CalendarCheck,
  ClipboardList,
  ChartNoAxesColumn,
  FileChartColumn,
  Settings,
  School,
  Bell,
  UserRound,
  Library
} from 'lucide-react'

const adminMenu = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { name: 'Students', icon: Users, path: '/students' },
  { name: 'Teachers', icon: GraduationCap, path: '/teachers' },
  { name: 'Courses', icon: BookOpen, path: '/courses' },
  { name: 'Attendance', icon: CalendarCheck, path: '/attendance' },
  { name: 'Assignments', icon: ClipboardList, path: '/assignments' },
  { name: 'Marks & Grades', icon: ChartNoAxesColumn, path: '/marks' },
  { name: 'Reports', icon: FileChartColumn, path: '/reports' },
  { name: 'Settings', icon: Settings, path: '/admin/settings' }
]

const teacherMenu = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/teacher-dashboard' },
  { name: 'My Classes', icon: School, path: '/teacher/classes' },
  { name: 'My Students', icon: Users, path: '/teacher/students' },
  { name: 'Attendance', icon: CalendarCheck, path: '/teacher/attendance' },
  { name: 'Assignments', icon: ClipboardList, path: '/teacher/assignments' },
  { name: 'Marks & Grades', icon: ChartNoAxesColumn, path: '/teacher/marks' },
  { name: 'Notifications', icon: Bell, path: '/teacher/notifications' },
  { name: 'Settings', icon: Settings, path: '/teacher/settings' }
]

const studentMenu = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/student-dashboard' },
  { name: 'My Classes', icon: Library, path: '/student/classes' },
  { name: 'Assignments', icon: ClipboardList, path: '/student/assignments' },
  { name: 'Marks & Grades', icon: ChartNoAxesColumn, path: '/student/marks' },
  { name: 'Attendance', icon: CalendarCheck, path: '/student/attendance' },
  { name: 'Notifications', icon: Bell, path: '/student/notifications' },
  { name: 'My Profile', icon: UserRound, path: '/student/profile' },
  { name: 'Settings', icon: Settings, path: '/student/settings' }
]

function Sidebar({ role = 'Admin' }) {
  const currentRole = role?.toLowerCase()

  const menuItems =
    currentRole === 'teacher'
      ? teacherMenu
      : currentRole === 'student'
        ? studentMenu
        : adminMenu

  return (
    <aside className={`sidebar ${currentRole}-sidebar`}>
      <div className="sidebar-logo">
        <h2><span>🎓</span> EduTrack</h2>
        <p>LEARN. TRACK. ACHIEVE.</p>
      </div>

      <p className="menu-label">MENU</p>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              to={item.path}
              key={item.name}
              end={item.name === 'Dashboard'}
              className={({ isActive }) => isActive ? 'active' : ''}
            >
              <span className="menu-icon">
                <Icon size={19} strokeWidth={1.7} />
              </span>
              <span>{item.name}</span>
            </NavLink>
          )
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="footer-illustration">📚</div>

        <h3>
          {currentRole === 'teacher'
            ? 'Inspire students!'
            : currentRole === 'student'
              ? 'Keep growing!'
              : 'Keep learning!'}
        </h3>

        <p>
          {currentRole === 'teacher'
            ? 'Great teachers create great futures.'
            : currentRole === 'student'
              ? 'Every day is a new chance to learn.'
              : 'Every step brings you closer to success.'}
        </p>
      </div>
    </aside>
  )
}

export default Sidebar

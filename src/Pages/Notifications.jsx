
import { useMemo, useState } from 'react'
import DashboardLayout from './DashboardLayout'
import Pagination from '../components/Pagination'
import './Notifications.css'

const teacherNotifications = [
  { id: 1, title: 'New assignment submission', message: 'Jasmine Priyadarshini submitted the Java Programming assignment.', category: 'Submissions', priority: 'High', time: '10 min ago', date: 'Today', icon: '↗', read: false },
  { id: 2, title: 'Attendance below target', message: 'BCA Semester 2 attendance is currently below the expected level.', category: 'Attendance', priority: 'High', time: '35 min ago', date: 'Today', icon: '◷', read: false },
  { id: 3, title: 'Marks entry reminder', message: 'Please complete the internal assessment marks entry.', category: 'Academic', priority: 'High', time: '1 hour ago', date: 'Today', icon: '✎', read: false },
  { id: 4, title: 'Student query received', message: 'Simran has sent a query regarding the Data Structures topic.', category: 'Messages', priority: 'Medium', time: '2 hours ago', date: 'Today', icon: '✉', read: false },
  { id: 5, title: 'Class schedule updated', message: 'Your BCA Semester 3 class schedule has been updated.', category: 'Schedule', priority: 'Medium', time: '4 hours ago', date: 'Today', icon: '▦', read: true },
  { id: 6, title: 'Assignment submitted', message: 'Eva submitted the Web Technology practical assignment.', category: 'Submissions', priority: 'Medium', time: 'Yesterday', date: 'Yesterday', icon: '↗', read: false },
  { id: 7, title: 'Faculty announcement', message: 'A new department announcement is available for review.', category: 'Academic', priority: 'Low', time: 'Yesterday', date: 'Yesterday', icon: '◈', read: true },
  { id: 8, title: 'Attendance report ready', message: 'The weekly attendance report is ready to review.', category: 'Attendance', priority: 'Low', time: 'Yesterday', date: 'Yesterday', icon: '◷', read: true },
  { id: 9, title: 'New student message', message: 'Ipsita sent a message about the upcoming practical.', category: 'Messages', priority: 'Medium', time: 'Yesterday', date: 'Yesterday', icon: '✉', read: false },
  { id: 10, title: 'Marks review pending', message: 'Please review the submitted marks for BCA Semester 1.', category: 'Academic', priority: 'High', time: '2 days ago', date: 'Earlier', icon: '✎', read: true },
  { id: 11, title: 'Assignment submitted', message: 'Santosh submitted the Java assignment.', category: 'Submissions', priority: 'Low', time: '2 days ago', date: 'Earlier', icon: '↗', read: true },
  { id: 12, title: 'Classroom update', message: 'The classroom details for your next session have changed.', category: 'Schedule', priority: 'Medium', time: '2 days ago', date: 'Earlier', icon: '▦', read: true },
  { id: 13, title: 'Student query received', message: 'Jayanti asked for clarification on the latest assignment.', category: 'Messages', priority: 'Low', time: '3 days ago', date: 'Earlier', icon: '✉', read: true },
  { id: 14, title: 'Attendance summary', message: 'Your monthly attendance summary is now available.', category: 'Attendance', priority: 'Low', time: '3 days ago', date: 'Earlier', icon: '◷', read: true },
  { id: 15, title: 'Assignment deadline', message: 'A reminder to review upcoming assignment deadlines.', category: 'Academic', priority: 'Medium', time: '4 days ago', date: 'Earlier', icon: '◈', read: true },
  { id: 16, title: 'New submission', message: 'Meoww submitted the Web Technology assignment.', category: 'Submissions', priority: 'Medium', time: '4 days ago', date: 'Earlier', icon: '↗', read: true },
  { id: 17, title: 'Timetable notice', message: 'The department shared an updated timetable notice.', category: 'Schedule', priority: 'Low', time: '5 days ago', date: 'Earlier', icon: '▦', read: true },
  { id: 18, title: 'Marks entry opened', message: 'The marks entry window is now open for your classes.', category: 'Academic', priority: 'Medium', time: '5 days ago', date: 'Earlier', icon: '✎', read: true },
  { id: 19, title: 'Student message', message: 'Cherry sent a message regarding class notes.', category: 'Messages', priority: 'Low', time: '6 days ago', date: 'Earlier', icon: '✉', read: true },
  { id: 20, title: 'Weekly report generated', message: 'Your weekly class activity report has been generated.', category: 'Attendance', priority: 'Low', time: '1 week ago', date: 'Earlier', icon: '◷', read: true },
]

const studentNotifications = [
  { id: 1, title: 'New assignment posted', message: 'Your Java Programming assignment is now available.', category: 'Assignments', priority: 'High', time: '10 min ago', date: 'Today', icon: '✎', read: false },
  { id: 2, title: 'Submission deadline approaching', message: 'Your Data Structures assignment deadline is approaching.', category: 'Deadlines', priority: 'High', time: '35 min ago', date: 'Today', icon: '◷', read: false },
  { id: 3, title: 'Marks published', message: 'Your Web Technology internal assessment marks are published.', category: 'Results', priority: 'High', time: '1 hour ago', date: 'Today', icon: '✦', read: false },
  { id: 4, title: 'Attendance update', message: 'Your latest attendance record has been updated.', category: 'Attendance', priority: 'Medium', time: '2 hours ago', date: 'Today', icon: '▦', read: false },
  { id: 5, title: 'Teacher announcement', message: 'A new announcement has been shared by your faculty.', category: 'Updates', priority: 'Medium', time: '4 hours ago', date: 'Today', icon: '◈', read: true },
  { id: 6, title: 'Practical schedule updated', message: 'Your upcoming practical schedule has been revised.', category: 'Schedule', priority: 'Medium', time: 'Yesterday', date: 'Yesterday', icon: '▦', read: false },
  { id: 7, title: 'Assignment reminder', message: 'Remember to review your pending Java assignment.', category: 'Deadlines', priority: 'High', time: 'Yesterday', date: 'Yesterday', icon: '◷', read: false },
  { id: 8, title: 'Exam notice published', message: 'A new examination notice is available on your dashboard.', category: 'Updates', priority: 'Medium', time: 'Yesterday', date: 'Yesterday', icon: '◈', read: true },
  { id: 9, title: 'Marks updated', message: 'Your Data Structures marks have been updated.', category: 'Results', priority: 'Low', time: 'Yesterday', date: 'Yesterday', icon: '✦', read: true },
  { id: 10, title: 'Attendance reminder', message: 'Check your attendance summary for this month.', category: 'Attendance', priority: 'Medium', time: '2 days ago', date: 'Earlier', icon: '▦', read: true },
  { id: 11, title: 'New study material', message: 'Your faculty shared new study material for Java.', category: 'Updates', priority: 'Low', time: '2 days ago', date: 'Earlier', icon: '◈', read: true },
  { id: 12, title: 'Assignment received', message: 'Your Web Technology assignment submission was received.', category: 'Assignments', priority: 'Low', time: '2 days ago', date: 'Earlier', icon: '✎', read: true },
  { id: 13, title: 'Classroom change', message: 'Your next class has been moved to a different room.', category: 'Schedule', priority: 'Medium', time: '3 days ago', date: 'Earlier', icon: '▦', read: true },
  { id: 14, title: 'Internal marks published', message: 'Your Mathematics internal marks are now available.', category: 'Results', priority: 'Medium', time: '3 days ago', date: 'Earlier', icon: '✦', read: true },
  { id: 15, title: 'Upcoming deadline', message: 'A reminder for your upcoming practical submission.', category: 'Deadlines', priority: 'Low', time: '4 days ago', date: 'Earlier', icon: '◷', read: true },
  { id: 16, title: 'Faculty update', message: 'Your faculty shared an important class update.', category: 'Updates', priority: 'Low', time: '4 days ago', date: 'Earlier', icon: '◈', read: true },
  { id: 17, title: 'Attendance report ready', message: 'Your weekly attendance report is ready to view.', category: 'Attendance', priority: 'Low', time: '5 days ago', date: 'Earlier', icon: '▦', read: true },
  { id: 18, title: 'Assignment feedback', message: 'Feedback for your previous assignment is available.', category: 'Assignments', priority: 'Medium', time: '5 days ago', date: 'Earlier', icon: '✎', read: true },
  { id: 19, title: 'Exam timetable notice', message: 'The department shared an examination timetable update.', category: 'Schedule', priority: 'Medium', time: '6 days ago', date: 'Earlier', icon: '▦', read: true },
  { id: 20, title: 'Semester update', message: 'A new semester-related update has been posted.', category: 'Updates', priority: 'Low', time: '1 week ago', date: 'Earlier', icon: '◈', read: true },
]

function Notifications({ role = 'Student' }) {
  const isTeacher = role === 'Teacher'
  const initialData = isTeacher ? teacherNotifications : studentNotifications

  const [notifications, setNotifications] = useState(initialData)
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  const categories = isTeacher
    ? ['All', 'Submissions', 'Attendance', 'Academic', 'Messages', 'Schedule']
    : ['All', 'Assignments', 'Deadlines', 'Results', 'Attendance', 'Updates', 'Schedule']

  const unreadCount = notifications.filter(item => !item.read).length

  const filteredNotifications = useMemo(() => {
    return notifications.filter(item => {
      const matchesFilter =
        filter === 'All' ||
        (filter === 'Unread' ? !item.read : item.category === filter)

      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.message.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase())

      return matchesFilter && matchesSearch
    })
  }, [notifications, filter, search])

  const totalPages = Math.ceil(filteredNotifications.length / 5)
  const visibleNotifications = filteredNotifications.slice((page - 1) * 5, page * 5)

  const priorityItems = notifications
    .filter(item => !item.read && item.priority === 'High')
    .slice(0, 4)

  const updateFilter = value => {
    setFilter(value)
    setPage(1)
  }

  const markRead = id => {
    setNotifications(prev =>
      prev.map(item => item.id === id ? { ...item, read: true } : item)
    )
  }

  const deleteNotification = id => {
    setNotifications(prev => prev.filter(item => item.id !== id))
  }

  const markAllRead = () => {
    setNotifications(prev => prev.map(item => ({ ...item, read: true })))
  }

  const markAllUnread = () => {
    setNotifications(prev => prev.map(item => ({ ...item, read: false })))
  }

  const resetPage = value => {
    setSearch(value)
    setPage(1)
  }

  return (
    <DashboardLayout role={role}>
      <section className="notifications-page">
        <div className="notification-heading">
          <div>
            <span className="notification-eyebrow">YOUR ACTIVITY SPACE</span>
            <h1>{isTeacher ? 'Faculty Inbox' : 'Your Notifications'}<span>.</span></h1>
            <p>
              {isTeacher
                ? 'Stay connected with your classes, students and academic updates.'
                : 'All your academic updates, reminders and important moments in one place.'}
            </p>
          </div>

          <div className="notification-heading-side">
            <div className="unread-counter">
              <span className="counter-dot"></span>
              <strong>{unreadCount}</strong>
              <span>unread updates</span>
            </div>
            <button className="mark-all-btn" onClick={markAllRead}>
              Mark all as read ↗
            </button>
          </div>
        </div>

        <div className="notification-overview">
          <div className="overview-main">
            <span className="overview-label">INBOX OVERVIEW</span>
            <div className="overview-number">{notifications.length.toString().padStart(2, '0')}</div>
            <span className="overview-caption">Total notifications received</span>
          </div>
          <div className="overview-divider"></div>
          <div className="overview-stat">
            <span className="overview-stat-icon unread-icon">◉</span>
            <div><strong>{unreadCount.toString().padStart(2, '0')}</strong><span>Unread</span></div>
          </div>
          <div className="overview-stat">
            <span className="overview-stat-icon read-icon">✓</span>
            <div><strong>{(notifications.length - unreadCount).toString().padStart(2, '0')}</strong><span>Read</span></div>
          </div>
          <div className="overview-note">
            <span>✧</span>
            <p>{isTeacher ? 'Keep up with your classroom activity.' : 'Never miss an academic update.'}</p>
          </div>
        </div>

        <div className="notification-workspace">
          <div className="notification-feed">
            <div className="feed-topline">
              <div>
                <span className="notification-eyebrow">LATEST ACTIVITY</span>
                <h2>Notification timeline</h2>
              </div>
              <button className="text-action" onClick={markAllUnread}>Reset demo ↺</button>
            </div>

            <div className="notification-toolbar">
              <div className="notification-search">
                <span>⌕</span>
                <input
                  type="text"
                  placeholder="Search your notifications..."
                  value={search}
                  onChange={event => resetPage(event.target.value)}
                />
                {search && <button onClick={() => resetPage('')}>×</button>}
              </div>
              <select value={filter} onChange={event => updateFilter(event.target.value)}>
                <option value="All">All updates</option>
                <option value="Unread">Unread only</option>
                {categories.filter(item => item !== 'All').map(item => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            <div className="timeline-list">
              {visibleNotifications.length > 0 ? (
                visibleNotifications.map((item, index) => (
                  <article className={`timeline-item ${item.read ? 'is-read' : 'is-unread'}`} key={item.id}>
                    <div className="timeline-rail">
                      <span className={`timeline-icon ${item.category.toLowerCase()}`}>
                        {item.icon}
                      </span>
                      {index !== visibleNotifications.length - 1 && <span className="timeline-line"></span>}
                    </div>

                    <div className="timeline-content">
                      <div className="timeline-meta">
                        <span className="timeline-category">{item.category}</span>
                        <span className="timeline-time">{item.time}</span>
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.message}</p>
                      <div className="timeline-bottom">
                        <span className={`priority-tag ${item.priority.toLowerCase()}`}>
                          {item.priority} priority
                        </span>
                        <div className="timeline-actions">
                          {!item.read && (
                            <button onClick={() => markRead(item.id)}>Mark read</button>
                          )}
                          <button className="delete-action" onClick={() => deleteNotification(item.id)}>Delete</button>
                        </div>
                      </div>
                    </div>
                    {!item.read && <span className="unread-indicator"></span>}
                  </article>
                ))
              ) : (
                <div className="empty-notifications">
                  <span>✧</span>
                  <h3>No notifications found</h3>
                  <p>Try changing your search or filter.</p>
                  <button onClick={() => { resetPage(''); updateFilter('All') }}>Clear filters</button>
                </div>
              )}
            </div>

            <div className="timeline-footer">
              <span>
                Showing {filteredNotifications.length ? (page - 1) * 5 + 1 : 0}–{Math.min(page * 5, filteredNotifications.length)} of {filteredNotifications.length} updates
              </span>
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={setPage}
              />
            </div>
          </div>

          <aside className="notification-sidebar">
            <div className="priority-panel">
              <div className="side-panel-heading">
                <div>
                  <span className="notification-eyebrow">NEEDS ATTENTION</span>
                  <h2>Priority inbox</h2>
                </div>
                <span className="priority-count">{priorityItems.length}</span>
              </div>

              {priorityItems.length > 0 ? (
                <div className="priority-list">
                  {priorityItems.map(item => (
                    <button className="priority-item" key={item.id} onClick={() => markRead(item.id)}>
                      <span className="priority-pulse"></span>
                      <span className="priority-item-text">
                        <strong>{item.title}</strong>
                        <small>{item.time} · {item.category}</small>
                      </span>
                      <span className="priority-arrow">↗</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="priority-empty">
                  <span>✓</span>
                  <p>You're all caught up. No urgent updates.</p>
                </div>
              )}
            </div>

            <div className="category-panel">
              <span className="notification-eyebrow">QUICK FILTERS</span>
              <h2>Explore updates</h2>
              <div className="category-filter-list">
                {categories.filter(item => item !== 'All').map((category, index) => {
                  const count = notifications.filter(item => item.category === category).length
                  return (
                    <button
                      className={filter === category ? 'category-filter active' : 'category-filter'}
                      key={category}
                      onClick={() => updateFilter(category)}
                    >
                      <span className={`category-mini-icon mini-${index}`}>{['✎', '◷', '✦', '▦', '◈', '▤'][index]}</span>
                      <span>{category}</span>
                      <small>{count.toString().padStart(2, '0')}</small>
                    </button>
                  )
                })}
              </div>
              <button className="view-all-filter" onClick={() => updateFilter('All')}>
                View all notifications <span>→</span>
              </button>
            </div>

            <div className="notification-tip">
              <span>✧ A LITTLE REMINDER</span>
              <p>{isTeacher
                ? 'A quick inbox check helps you stay on top of student activity.'
                : 'Check your inbox regularly to stay updated with classes and deadlines.'}</p>
            </div>
          </aside>
        </div>
      </section>
    </DashboardLayout>
  )
}

export default Notifications

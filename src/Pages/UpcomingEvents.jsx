
import './UpcomingEvents.css'

function UpcomingEvents() {
  const events = [
    {
      date: '10',
      month: 'DEC',
      title: 'Internal Assessment',
      description: 'BCA Semester Examination',
      time: '10:00 AM',
      type: 'Exam',
      icon: '📝'
    },
    {
      date: '12',
      month: 'DEC',
      title: 'Assignment Submission',
      description: 'Final submission deadline',
      time: '11:59 PM',
      type: 'Deadline',
      icon: '📚'
    },
    {
      date: '15',
      month: 'DEC',
      title: 'Faculty Meeting',
      description: 'Monthly academic discussion',
      time: '02:00 PM',
      type: 'Meeting',
      icon: '👨‍🏫'
    },
    {
      date: '18',
      month: 'DEC',
      title: 'Annual Tech Fest',
      description: 'College cultural and technical event',
      time: '09:00 AM',
      type: 'Event',
      icon: '🎉'
    }
  ]

  return (
    <section className="upcoming-events">

      <div className="events-header">
        <div>
          <h2>Upcoming Events</h2>
          <p>Stay updated with your academic calendar.</p>
        </div>

        <button className="view-events-btn">
          View Calendar →
        </button>
      </div>

      <div className="events-list">

        {events.map((event, index) => (
          <div className="event-item" key={index}>

            <div className="event-date">
              <h3>{event.date}</h3>
              <span>{event.month}</span>
            </div>

            <div className="event-icon">
              {event.icon}
            </div>

            <div className="event-details">
              <h3>{event.title}</h3>
              <p>{event.description}</p>
            </div>

            <div className="event-meta">
              <span className={`event-type ${event.type.toLowerCase()}`}>
                {event.type}
              </span>
              <p>◷ {event.time}</p>
            </div>

          </div>
        ))}

      </div>

    </section>
  )
}

export default UpcomingEvents

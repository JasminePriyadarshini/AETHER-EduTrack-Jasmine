
import { useState } from 'react'
import DashboardLayout from './DashboardLayout'
import './Settings.css'

function Settings({ role = 'Admin' }) {
  const [tab, setTab] = useState('Preferences')
  const [theme, setTheme] = useState('Light')
  const [language, setLanguage] = useState('English')
  const [email, setEmail] = useState(true)
  const [push, setPush] = useState(true)
  const [assignment, setAssignment] = useState(true)
  const [twoFactor, setTwoFactor] = useState(false)
  const [visibility, setVisibility] = useState(true)

  const roleDetails = {
    Admin: {
      name: 'Administrator',
      subtitle: 'Institution management & platform controls',
      initials: 'AD',
      items: ['Institution profile', 'Academic session', 'User permissions', 'System preferences']
    },
    Teacher: {
      name: 'Faculty Member',
      subtitle: 'Teaching workspace & classroom preferences',
      initials: 'TC',
      items: ['Teaching preferences', 'Classroom alerts', 'Student visibility', 'Academic tools']
    },
    Student: {
      name: 'Student Account',
      subtitle: 'Personal learning & academic preferences',
      initials: 'ST',
      items: ['Learning preferences', 'Study reminders', 'Profile visibility', 'Academic updates']
    }
  }

  const details = roleDetails[role] || roleDetails.Admin

  const tabs = [
    { name: 'Preferences', icon: '✧' },
    { name: 'Notifications', icon: '♧' },
    { name: 'Privacy', icon: '◇' },
    { name: 'Account', icon: '◎' }
  ]

  const Toggle = ({ value, onChange }) => (
    <button
      className={`new-toggle ${value ? 'on' : ''}`}
      onClick={() => onChange(!value)}
      aria-label="Toggle setting"
    >
      <span />
    </button>
  )

  return (
    <DashboardLayout role={role}>
      <div className="new-settings">

        <div className="ns-header">
          <div>
            <span className="ns-kicker">EDUTRACK / PERSONAL SPACE</span>
            <h1>Settings<span>.</span></h1>
            <p>Fine-tune your digital workspace.</p>
          </div>
          <div className="ns-status">
            <span className="ns-status-dot" />
            All systems operational
          </div>
        </div>

        <div className="ns-profile">
          <div className="ns-profile-left">
            <div className="ns-avatar">{details.initials}</div>
            <div>
              <span className="ns-profile-label">CURRENT WORKSPACE</span>
              <h2>{details.name}</h2>
              <p>{details.subtitle}</p>
            </div>
          </div>
          <div className="ns-profile-right">
            <span>ACCOUNT TYPE</span>
            <strong>{role}</strong>
          </div>
        </div>

        <div className="ns-navigation">
          {tabs.map(item => (
            <button
              key={item.name}
              onClick={() => setTab(item.name)}
              className={tab === item.name ? 'active' : ''}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </div>

        {tab === 'Preferences' && (
          <div className="ns-section">
            <div className="ns-section-heading">
              <div>
                <span>01 / PERSONALISE</span>
                <h2>Your environment</h2>
                <p>Choose how EduTrack looks and feels.</p>
              </div>
              <div className="ns-heading-icon">✦</div>
            </div>

            <div className="ns-grid">
              <div className="ns-card ns-theme-card">
                <div className="ns-card-top">
                  <span className="ns-icon purple">◐</span>
                  <span className="ns-card-number">01</span>
                </div>
                <h3>Appearance</h3>
                <p>Select your preferred interface theme.</p>
                <div className="ns-theme-options">
                  {['Light', 'Dark', 'System'].map(item => (
                    <button
                      key={item}
                      className={theme === item ? 'chosen' : ''}
                      onClick={() => setTheme(item)}
                    >
                      {item === 'Light' ? '☀' : item === 'Dark' ? '☾' : '◉'}
                      <span>{item}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="ns-card">
                <div className="ns-card-top">
                  <span className="ns-icon pink">文</span>
                  <span className="ns-card-number">02</span>
                </div>
                <h3>Language</h3>
                <p>Choose your preferred display language.</p>
                <select value={language} onChange={e => setLanguage(e.target.value)}>
                  <option>English</option>
                  <option>Hindi</option>
                  <option>Odia</option>
                </select>
                <span className="ns-helper">Changes your interface language preference.</span>
              </div>

              <div className="ns-card ns-wide">
                <div className="ns-card-top">
                  <span className="ns-icon peach">✧</span>
                  <span className="ns-card-number">03</span>
                </div>
                <h3>Workspace shortcuts</h3>
                <p>Quick overview of your role-specific workspace.</p>
                <div className="ns-shortcuts">
                  {details.items.map((item, index) => (
                    <div key={item}>
                      <span>0{index + 1}</span>
                      {item}
                      <b>↗</b>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'Notifications' && (
          <div className="ns-section">
            <div className="ns-section-heading">
              <div>
                <span>02 / STAY UPDATED</span>
                <h2>Notification centre</h2>
                <p>Choose which updates deserve your attention.</p>
              </div>
              <div className="ns-heading-icon">♧</div>
            </div>

            <div className="ns-card ns-notification-card">
              <div className="ns-card-top">
                <span className="ns-icon purple">✉</span>
                <span className="ns-card-number">01</span>
              </div>
              <h3>Communication channels</h3>
              <p>Manage where you receive updates.</p>
              {[
                ['Email notifications', 'Important updates sent to your email.', email, setEmail],
                ['Push notifications', 'Instant alerts inside EduTrack.', push, setPush],
                ['Assignment reminders', role === 'Student' ? 'Get notified about deadlines.' : 'Get notified about assignment activity.', assignment, setAssignment]
              ].map(([name, desc, value, setter]) => (
                <div className="ns-setting-row" key={name}>
                  <div><strong>{name}</strong><p>{desc}</p></div>
                  <Toggle value={value} onChange={setter} />
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'Privacy' && (
          <div className="ns-section">
            <div className="ns-section-heading">
              <div>
                <span>03 / YOUR CONTROL</span>
                <h2>Privacy & security</h2>
                <p>Your information, your preferences.</p>
              </div>
              <div className="ns-heading-icon">◇</div>
            </div>

            <div className="ns-grid">
              <div className="ns-card ns-wide">
                <div className="ns-card-top">
                  <span className="ns-icon pink">⌑</span>
                  <span className="ns-card-number">01</span>
                </div>
                <h3>Account protection</h3>
                <p>Manage additional account security.</p>
                <div className="ns-setting-row">
                  <div><strong>Two-step verification</strong><p>Add an extra verification step to your sign-in.</p></div>
                  <Toggle value={twoFactor} onChange={setTwoFactor} />
                </div>
                <div className="ns-security-status">
                  <span className="ns-status-dot" />
                  {twoFactor ? 'Additional verification enabled' : 'Standard account protection'}
                </div>
              </div>

              <div className="ns-card">
                <div className="ns-card-top">
                  <span className="ns-icon peach">◎</span>
                  <span className="ns-card-number">02</span>
                </div>
                <h3>Profile visibility</h3>
                <p>Control profile visibility preferences.</p>
                <div className="ns-setting-row">
                  <div><strong>Visible profile</strong><p>{visibility ? 'Profile visibility enabled.' : 'Profile visibility disabled.'}</p></div>
                  <Toggle value={visibility} onChange={setVisibility} />
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'Account' && (
          <div className="ns-section">
            <div className="ns-section-heading">
              <div>
                <span>04 / ACCOUNT DETAILS</span>
                <h2>Account overview</h2>
                <p>Your EduTrack account information.</p>
              </div>
              <div className="ns-heading-icon">◎</div>
            </div>

            <div className="ns-card ns-account-card">
              <div className="ns-account-avatar">{details.initials}</div>
              <div className="ns-account-info">
                <span>ACTIVE ACCOUNT</span>
                <h3>{details.name}</h3>
                <p>{details.subtitle}</p>
              </div>
              <span className="ns-account-badge">● Active</span>
            </div>

            <div className="ns-card ns-wide">
              <h3>Account information</h3>
              {[
                ['Platform', 'EduTrack'],
                ['Account role', role],
                ['Department', 'Computer Applications'],
                ['Academic session', '2026–2027']
              ].map(([label, value]) => (
                <div className="ns-setting-row" key={label}>
                  <strong>{label}</strong>
                  <span className="ns-account-value">{value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="ns-footer">
          <span>✦ &nbsp; MADE FOR BETTER LEARNING</span>
          <span>EDUTRACK SETTINGS · {role.toUpperCase()}</span>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Settings

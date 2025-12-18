import { Link } from 'react-router-dom'
import { days, totalDays } from '../data/bootcampData'
import { useBootcampProgress } from '../hooks/useBootcampProgress'

function Dashboard() {
  const { completedDays, progress, lastUpdated } = useBootcampProgress()

  const completedCount = completedDays.length
  const remainingCount = totalDays - completedCount

  return (
    <section className="dashboard">
      <header className="page-header">
        <h1>My Progress</h1>
        <p className="muted">
          Track how far you have come through the 21-day journey and quickly open
          any day to continue.
        </p>
      </header>

      <div className="progress-panel">
        <div className="progress-header">
          <div>
            <p className="label">Overall completion</p>
            <p className="progress-percentage">
              {Math.round(progress)}%
            </p>
          </div>
          <div className="progress-counts">
            <span>{completedCount} days completed</span>
            <span>{remainingCount} days remaining</span>
          </div>
        </div>
        <div className="progress-bar">
          <div
            className="progress-bar-inner"
            style={{ width: `${progress}%` }}
          />
        </div>
        {lastUpdated && (
          <p className="muted small">
            Last updated: {new Date(lastUpdated).toLocaleString()}
          </p>
        )}
      </div>

      <div className="day-list compact">
        {days.map((day) => {
          const isCompleted = completedDays.includes(day.id)
          return (
            <article key={day.id} className="day-row">
              <div className="day-row-main">
                <span className="badge">Day {day.number}</span>
                <div>
                  <h2>{day.title}</h2>
                  <p className="muted small">{day.description}</p>
                </div>
              </div>
              <div className="day-row-meta">
                <span
                  className={`status-pill ${
                    isCompleted ? 'status-completed' : 'status-pending'
                  }`}
                >
                  {isCompleted ? 'Completed' : 'Not yet completed'}
                </span>
                <Link to={`/day/${day.id}`} className="btn btn-ghost">
                  Open
                </Link>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Dashboard



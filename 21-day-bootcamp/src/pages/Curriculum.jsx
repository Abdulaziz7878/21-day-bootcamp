import { Link } from 'react-router-dom'
import { bootcampMeta, days, totalDays } from '../data/bootcampData'

function Curriculum() {
  return (
    <section>
      <header className="page-header">
        <h1>21-Day Curriculum</h1>
        <p className="muted">
          A structured {totalDays}-day journey combining in-person sessions, guided materials,
          and reflection to help you become job-ready.
        </p>
        <p className="muted small">
          Schedule: {bootcampMeta.format}
        </p>
      </header>

      <div className="info-banner">
        <p>
          Each day has a dedicated PDF and a reflection space. Your facilitator will upload or
          share the correct PDF for your cohort. You can still use this platform to follow the
          sequence, complete exercises, and track your progress.
        </p>
      </div>

      <div className="day-list">
        {days.map((day) => (
          <article key={day.id} className="day-card">
            <div className="day-card-header">
              <span className="badge">Day {day.number}</span>
              <h2>{day.title}</h2>
            </div>
            <p className="muted">{day.description}</p>
            <div className="day-card-footer">
              <Link to={`/day/${day.id}`} className="btn btn-ghost">
                Open day
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Curriculum



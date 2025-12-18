import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { days } from '../data/bootcampData'
import { useBootcampProgress } from '../hooks/useBootcampProgress'

function DayDetail() {
  const { dayId } = useParams()
  const numericId = Number(dayId)
  const day = days.find((d) => d.id === numericId)

  const {
    completedDays,
    toggleDayCompleted,
    saveReflection,
    getReflection,
  } = useBootcampProgress()

  const [reflection, setReflection] = useState(() =>
    Number.isNaN(numericId) ? '' : getReflection(numericId),
  )
  const [saveMessage, setSaveMessage] = useState('')

  if (!day) {
    return <Navigate to="/curriculum" replace />
  }

  const isCompleted = completedDays.includes(day.id)

  const handleSaveReflection = (event) => {
    event.preventDefault()
    saveReflection(day.id, reflection.trim())
    setSaveMessage('Reflection saved for this day.')
    window.setTimeout(() => {
      setSaveMessage('')
    }, 2500)
  }

  return (
    <section className="day-detail">
      <header className="page-header">
        <p className="eyebrow">Day {day.number}</p>
        <h1>{day.title}</h1>
        <p className="muted">{day.description}</p>
        <div className="page-header-actions">
          <button
            type="button"
            className={`btn ${isCompleted ? 'btn-outline' : 'btn-primary'}`}
            onClick={() => toggleDayCompleted(day.id)}
          >
            {isCompleted ? 'Mark as not completed' : 'Mark day as completed'}
          </button>
          <Link to="/curriculum" className="btn btn-ghost">
            Back to curriculum
          </Link>
        </div>
      </header>

      <div className="panel-grid">
        <article className="panel">
          <h2>Today&apos;s material</h2>
          {day.pdfUrl ? (
            <p>
              <a
                href={day.pdfUrl}
                target="_blank"
                rel="noreferrer"
                className="link"
              >
                {day.pdfLabel}
              </a>
            </p>
          ) : (
            <p className="muted">
              The PDF material for this day will be shared with you by your
              facilitator (for example via this platform, email, or messaging
              group). Once ready, it can be linked here so participants can
              access it directly.
            </p>
          )}
          <p className="muted small">
            Bring your questions about this material to the next in-person
            session or online meeting.
          </p>
        </article>

        <article className="panel">
          <h2>Your reflection & notes</h2>
          <p className="muted">
            Use this space to record what you learned today, actions you will
            take, and questions you still have. Your notes stay on this device
            and can be reviewed at any time.
          </p>
          <form onSubmit={handleSaveReflection} className="form">
            <label className="form-field">
              <span>Reflection / key lessons</span>
              <textarea
                value={reflection}
                onChange={(event) => setReflection(event.target.value)}
                rows={6}
                placeholder="What did you learn today? What will you do differently?"
              />
            </label>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Save reflection
              </button>
              {saveMessage && <span className="save-message">{saveMessage}</span>}
            </div>
          </form>
        </article>
      </div>
    </section>
  )
}

export default DayDetail



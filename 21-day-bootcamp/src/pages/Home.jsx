import { Link } from 'react-router-dom'
import { BOOTCAMP_NAME, bootcampMeta, totalDays } from '../data/bootcampData'

function Home() {
  return (
    <section className="home">
      <div className="hero">
        <div className="hero-text">
          <p className="eyebrow">Job Readiness Bootcamp</p>
          <h1>
            Get job-ready in <span className="highlight">21 days</span>
          </h1>
          <p className="hero-subtitle">
            {BOOTCAMP_NAME} is a structured, {totalDays}-day experience that helps
            graduates move from uncertainty to confidence with a clear plan,
            practical tools, and guided support.
          </p>
          <div className="hero-actions">
            <Link to="/curriculum" className="btn btn-primary">
              View 21-Day Curriculum
            </Link>
            <Link to="/dashboard" className="btn btn-secondary">
              Go to My Progress
            </Link>
          </div>
          <p className="hero-meta">
            Format: {bootcampMeta.format}
            <br />
            Audience: {bootcampMeta.targetAudience}
          </p>
        </div>
        <div className="hero-panel">
          <div className="stat-card">
            <h2>Central learning hub</h2>
            <p>
              This website is the main system for {BOOTCAMP_NAME}: daily lessons,
              exercises, reflections, and simple progress tracking in one place.
            </p>
          </div>
          <div className="stat-grid">
            <div className="stat">
              <span className="stat-number">{totalDays}</span>
              <span className="stat-label">Days of focused learning</span>
            </div>
            <div className="stat">
              <span className="stat-number">1–3</span>
              <span className="stat-label">Hours per day</span>
            </div>
            <div className="stat">
              <span className="stat-number">1</span>
              <span className="stat-label">Clear career action plan</span>
            </div>
          </div>
        </div>
      </div>

      <section className="section-grid">
        <div>
          <h2>Why this bootcamp exists</h2>
          <p>
            Many graduates leave university with strong theoretical knowledge but
            limited exposure to the practical skills, tools, and behaviours that
            employers expect. The result is a difficult and sometimes
            discouraging job search.
          </p>
          <p>
            {BOOTCAMP_NAME} was designed to close this gap in a focused 21-day
            journey. Each day builds on the previous one: from understanding the
            job market to crafting professional documents, preparing for
            interviews, and planning the first months in a new role.
          </p>
        </div>
        <div>
          <h2>What this platform will do</h2>
          <ul className="list">
            <li>Organise daily lessons and PDFs in a clear 21-day roadmap</li>
            <li>Provide space for exercises, notes, and daily reflections</li>
            <li>Help participants see their progress at a glance</li>
            <li>Support both in-person sessions and occasional online meetings</li>
          </ul>
        </div>
      </section>
    </section>
  )
}

export default Home



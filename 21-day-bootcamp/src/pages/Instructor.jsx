import { bootcampMeta } from '../data/bootcampData'

function Instructor() {
  const { instructor } = bootcampMeta

  return (
    <section className="instructor">
      <header className="page-header">
        <h1>Instructor & Mentor</h1>
        <p className="muted">
          The bootcamp is led by an experienced professional who understands both
          the expectations of employers and the challenges faced by new
          graduates.
        </p>
      </header>

      <div className="instructor-layout">
        <div className="instructor-photo-placeholder">
          <span>Photo placeholder</span>
          <p className="muted small">
            You can replace this area with an official photo of{' '}
            {instructor.name} later.
          </p>
        </div>
        <div className="instructor-bio">
          <h2>{instructor.name}</h2>
          <p className="muted">{instructor.title}</p>
          <p>{instructor.bio}</p>
          <p>
            Throughout the 21 days, participants receive guidance on how to think
            like a professional, communicate clearly, and take practical steps
            towards meaningful employment.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Instructor



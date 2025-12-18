import { bootcampMeta } from '../data/bootcampData'

function Pricing() {
  const { pricing } = bootcampMeta

  return (
    <section className="pricing">
      <header className="page-header">
        <h1>Pricing & Scholarships</h1>
        <p className="muted">
          Transparent pricing with the possibility of partial or full
          scholarships for eligible participants.
        </p>
      </header>

      <div className="pricing-layout">
        <article className="panel">
          <h2>Standard tuition</h2>
          <p className="price">
            <span className="price-amount">
              {pricing.standard.toLocaleString()} {pricing.currency}
            </span>
            <span className="price-note">per participant, for the full 21 days</span>
          </p>
          <p className="muted">
            The tuition covers access to all 21 days of teaching, materials,
            exercises, and progress tracking on this platform.
          </p>
        </article>

        <article className="panel">
          <h2>Scholarships & discounts</h2>
          <p>{pricing.scholarships}</p>
          <p className="muted small">
            The specific availability of scholarships depends on cohort timing
            and partnerships. Please contact the bootcamp coordinator to confirm
            what support is currently available.
          </p>
        </article>
      </div>
    </section>
  )
}

export default Pricing



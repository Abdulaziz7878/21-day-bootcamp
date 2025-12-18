import { useState } from 'react'

function Contact() {
  const [status, setStatus] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    setStatus(
      'Your details have been captured locally. Once this form is connected to an email or database, submissions will be delivered to the coordinator.',
    )
  }

  return (
    <section className="contact">
      <header className="page-header">
        <h1>Contact & Applications</h1>
        <p className="muted">
          Use this page to share how participants should apply and how they can
          reach the bootcamp coordinator. For now, this form is a placeholder
          that you can later connect to your preferred system.
        </p>
      </header>

      <div className="panel-grid">
        <article className="panel">
          <h2>Application / enquiry form</h2>
          <form onSubmit={handleSubmit} className="form">
            <label className="form-field">
              <span>Full name</span>
              <input type="text" name="name" required />
            </label>
            <label className="form-field">
              <span>Email</span>
              <input type="email" name="email" required />
            </label>
            <label className="form-field">
              <span>Phone number</span>
              <input type="tel" name="phone" required />
            </label>
            <label className="form-field">
              <span>Message</span>
              <textarea
                name="message"
                rows={4}
                placeholder="Briefly describe your background and why you want to join the bootcamp."
                required
              />
            </label>
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Submit
              </button>
              {status && <span className="save-message">{status}</span>}
            </div>
          </form>
        </article>

        <article className="panel">
          <h2>Official contact details</h2>
          <p>
            Once you provide your official contact information, it can be added
            here. For example:
          </p>
          <ul className="list">
            <li>
              <strong>Email:</strong> e.g. <code>info@21daybootcamp.com</code>
            </li>
            <li>
              <strong>Phone / WhatsApp:</strong> e.g. <code>+251 9XX XXX XXX</code>
            </li>
            <li>
              <strong>Location:</strong> e.g. city, campus, or training centre
            </li>
          </ul>
          <p className="muted small">
            Replace these examples with the real details so participants know how
            to reach you directly if they have questions before applying.
          </p>
        </article>
      </div>
    </section>
  )
}

export default Contact



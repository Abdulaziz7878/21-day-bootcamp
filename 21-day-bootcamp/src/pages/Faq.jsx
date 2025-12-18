function Faq() {
  const faqs = [
    {
      question: 'Who is this bootcamp for?',
      answer:
        'The bootcamp is designed for graduates who are not yet working in a professional job and want structured support to become job-ready.',
    },
    {
      question: 'How is the bootcamp delivered?',
      answer:
        'The primary delivery is in-person, typically for 1–3 hours per day over 21 days. When needed, online meetings are used to support or extend the in-person sessions.',
    },
    {
      question: 'What does this website do?',
      answer:
        'This website is the central system for the 21-day journey. It organises daily topics, links to materials, and gives each participant space for reflections and simple progress tracking.',
    },
    {
      question: 'Do I need to bring anything to the sessions?',
      answer:
        'You should bring a notebook, pen, and (if possible) a laptop or smartphone so you can access the platform, complete exercises, and edit your CV or LinkedIn profile.',
    },
    {
      question: 'Will I get a job after completing the bootcamp?',
      answer:
        'No programme can guarantee a specific job, but the bootcamp is designed to significantly improve your readiness, confidence, and ability to present yourself professionally to employers.',
    },
    {
      question: 'How are scholarships decided?',
      answer:
        'Scholarships, when available, are typically based on need and/or partnership agreements. Details are shared for each cohort by the bootcamp coordinator.',
    },
    {
      question: 'How do I apply or ask more questions?',
      answer:
        'You can use the contact page on this site to send a message, or contact the bootcamp coordinator directly using the official phone number or email once provided.',
    },
  ]

  return (
    <section className="faq">
      <header className="page-header">
        <h1>Frequently Asked Questions</h1>
        <p className="muted">
          Key information about how the 21 Day Bootcamp works. You can adapt or
          extend these questions as you receive feedback from participants.
        </p>
      </header>

      <div className="faq-list">
        {faqs.map((item) => (
          <article key={item.question} className="faq-item">
            <h2>{item.question}</h2>
            <p>{item.answer}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Faq



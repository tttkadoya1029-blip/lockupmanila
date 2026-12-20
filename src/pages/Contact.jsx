import { useState } from 'react'

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="section">
      <p className="eyebrow">Reservations</p>
      <h1>Book a Table</h1>
      <div className="grid grid--2">
        <div>
          <p className="lead">
            Reach out to reserve your table at Lockup Manila, or drop by — walk-ins are
            always welcome after 5 PM.
          </p>
          <p>123 Jupiter St, Makati City, Metro Manila</p>
          <p>+63 2 8123 4567</p>
          <p>hello@lockupmanila.com</p>
          <p>Open daily 5:00 PM – 2:00 AM</p>
          <p className="footer__social-label" style={{ marginTop: '1.5rem' }}>
            Follow us
          </p>
          <p>
            <a href="https://www.instagram.com/lockupmanila/" target="_blank" rel="noreferrer">
              Instagram
            </a>{' '}
            &middot;{' '}
            <a href="https://www.facebook.com/profile.php?id=61597526023025" target="_blank" rel="noreferrer">
              Facebook
            </a>
          </p>
        </div>
        <form className="form" onSubmit={handleSubmit}>
          <label>
            Name
            <input type="text" name="name" required />
          </label>
          <label>
            Email
            <input type="email" name="email" required />
          </label>
          <label>
            Party size
            <input type="number" name="partySize" min="1" max="20" required />
          </label>
          <label>
            Preferred date
            <input type="date" name="date" required />
          </label>
          <button type="submit" className="btn btn--primary">
            Request reservation
          </button>
          {submitted && <p className="form__success">Thanks! We&apos;ll confirm your table shortly.</p>}
        </form>
      </div>
    </section>
  )
}

export default Contact

import { Link } from 'react-router-dom'

const lineup = [
  { name: 'steak', alt: 'Sliced beef steak with pasta and garlic on a hot iron plate' },
  { name: 'cocktails', alt: "Warden's Experiment: colorful cocktails in a rack of test tubes" },
  // phones show reception beside the bar; wider screens show the rack instead (see index.css)
  { name: 'reception', alt: 'Receptionist in a striped prisoner uniform at the front desk' },
  { name: 'bar', alt: 'Officer behind the bar with test tubes and bottles' },
  { name: 'rack', alt: 'Lock-Up Manila T-shirts above the gun rack display' },
  { name: 'kitchen', alt: 'Kitchen crew in orange prisoner shirts' },
  { name: 'cells', alt: 'Two officers in the red-lit cell block corridor' },
]

const heightMarks = [
  { label: '6', top: '1.5%' },
  { label: '5', top: '21%' },
  { label: '4', top: '40.5%' },
  { label: '3', top: '60%' },
  { label: '2', top: '79.5%' },
]

function HazardIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2 23 21.5H1Z" fill="#0c0c0c" />
      <path d="M12 6 19.6 19.5H4.4Z" fill="#ffc61a" />
      <path d="M11 10h2v5h-2zM11 16.2h2v2h-2z" fill="#0c0c0c" />
    </svg>
  )
}

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero__content">
          <h1>Get locked up in Manila</h1>
          <p className="hero__lead">
            A prison restaurant &amp; bar in Poblacion. Officers behind the bar, prisoners in
            the kitchen, and one sushi roll packed with wasabi.
          </p>
          <div className="actions">
            <a href="tel:+639608514003" className="btn btn--primary">
              Reserve a table
            </a>
            <Link to="/menu" className="btn btn--ghost">
              View menu
            </Link>
          </div>
        </div>
        <div className="hero__photo">
          <img
            src="/images/hero-door.jpg"
            alt="The steel cell door at Lock-Up Manila, with the logo projected on an orange wall"
            width="1600"
            height="2133"
            fetchPriority="high"
          />
        </div>
      </section>

      <div className="stripes" aria-hidden="true" />

      <div className="lineup">
        <section className="section">
          <h2>The usual suspects</h2>
          <img
            className="lineup__lead"
            src="/images/officers.jpg"
            alt="Two officers with batons and handcuffs in front of the glowing Lock-Up Manila logo"
            loading="lazy"
          />
          <div className="lineup__wall">
            {heightMarks.map((m) => (
              <span key={m.label} className="lineup__mark" style={{ top: m.top }} aria-hidden="true">
                {m.label}
              </span>
            ))}
            {lineup.map((p) => (
              <img
                key={p.name}
                className={`lineup__${p.name}`}
                src={`/images/inside-${p.name}.jpg`}
                alt={p.alt}
                loading="lazy"
              />
            ))}
          </div>
          <Link to="/gallery" className="btn btn--ghost">
            See full gallery
          </Link>
        </section>
      </div>

      <div className="wall">
        <section className="section">
          <h2>Read before entering</h2>
          <div className="signs">
            <div className="sign sign--notice">
              <p className="sign__head">Notice</p>
              <div className="sign__body">
                <h3>Prisoner&apos;s Plates</h3>
                <p>Big platters from the USA, Mexico, and Japan, plus Filipino family favorites. No one leaves hungry.</p>
              </div>
            </div>
            <div className="sign sign--caution">
              <p className="sign__head">Caution</p>
              <div className="sign__body">
                <h3>Signature Cocktails</h3>
                <p>Try the Warden&apos;s Experiment or the Weng Weng bag. You have the right to remain thirsty.</p>
              </div>
            </div>
            <div className="sign sign--warning">
              <p className="sign__head">
                <HazardIcon />
                Warning
              </p>
              <div className="sign__body">
                <h3>Russian Roulette</h3>
                <p>One cheese stick is painfully spicy. One sushi roll is full of wasabi. Nobody will tell you which.</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="find">
        <section className="section">
          <h2>Turn yourself in</h2>
          <p>Poblacion, Makati. Open daily, 6:00 PM – 2:00 AM.</p>
          <div className="actions">
            <a href="tel:+639608514003" className="btn btn--primary">
              Call to reserve: +63 960 851 4003
            </a>
            <a
              href="https://www.instagram.com/lockupmanila/"
              target="_blank"
              rel="noreferrer"
              className="btn btn--ghost"
            >
              @lockupmanila
            </a>
          </div>
        </section>
      </div>

      <div className="stripes" aria-hidden="true" />
    </>
  )
}

export default Home

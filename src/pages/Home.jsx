import { Link } from 'react-router-dom'

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero__content">
          <p className="eyebrow">Speakeasy Bar &amp; Kitchen</p>
          <h1>Unlock the night in Manila.</h1>
          <p className="hero__lead">
            Hidden behind an unmarked door, Lockup Manila pours bold craft cocktails and
            serves up a comfort-food menu built for late nights with friends.
          </p>
          <div className="hero__actions">
            <Link to="/contact" className="btn btn--primary">
              Reserve a table
            </Link>
            <Link to="/menu" className="btn btn--ghost">
              View menu
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Why Lockup</h2>
        <div className="grid grid--3">
          <div className="card">
            <h3>Signature Cocktails</h3>
            <p>Barrel-aged classics and originals shaken up by our award-winning bartenders.</p>
          </div>
          <div className="card">
            <h3>Late Night Eats</h3>
            <p>A Filipino-inspired comfort food menu, served until closing every night.</p>
          </div>
          <div className="card">
            <h3>Live Music</h3>
            <p>Acoustic sets Thursday through Saturday, starting at 9 PM.</p>
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <h2>Find us tonight</h2>
        <p>123 Jupiter St, Makati City &middot; Open daily 5:00 PM – 2:00 AM</p>
        <Link to="/contact" className="btn btn--primary">
          Book a table
        </Link>
      </section>
    </>
  )
}

export default Home

import { Link } from 'react-router-dom'

const previewImages = ['/images/gallery-08.jpg', '/images/gallery-11.jpg', '/images/gallery-04.jpg', '/images/gallery-12.jpg']

function Home() {
  return (
    <>
      <section className="hero" style={{ backgroundImage: "url('/images/gallery-05.jpg')" }}>
        <div className="hero__overlay" />
        <div className="hero__content">
          <p className="eyebrow">Speakeasy Bar &amp; Kitchen</p>
          <h1>Unlock the night in Manila.</h1>
          <p className="hero__lead">
            Hidden behind an unmarked door, Lockup Manila pours bold craft cocktails and
            serves up a comfort-food menu built for late nights with friends.
          </p>
          <div className="hero__actions">
            <a href="tel:+639608514003" className="btn btn--primary">
              Reserve a table
            </a>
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
            <p>Bold cocktails like the Warden&apos;s Experiment and Weng Weng bag, shaken up for a long night in.</p>
          </div>
          <div className="card">
            <h3>Prisoner&apos;s Plates</h3>
            <p>Hearty platters inspired by the USA, Mexico, and Japan, plus Filipino family favorites.</p>
          </div>
          <div className="card">
            <h3>Russian Roulette</h3>
            <p>Spicy calamares and wasabi-loaded sushi rolls — order if you dare.</p>
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <h2>Inside Lockup</h2>
        <div className="grid grid--4 preview-grid">
          {previewImages.map((src) => (
            <div key={src} className="preview-grid__item">
              <img src={src} alt="Lockup Manila" loading="lazy" />
            </div>
          ))}
        </div>
        <Link to="/gallery" className="btn btn--ghost" style={{ marginTop: '1.5rem' }}>
          See full gallery
        </Link>
      </section>

      <section className="section section--dark">
        <h2>Find us tonight</h2>
        <p>Makati City &middot; Open daily for dinner &amp; drinks</p>
        <div className="hero__actions">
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
    </>
  )
}

export default Home

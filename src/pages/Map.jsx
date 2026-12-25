function Map() {
  return (
    <section className="section">
      <h1>Find your way in</h1>
      <p className="lead">
        Matheus Building, 5644 Don Pedro, Poblacion, Makati, 1210 Metro Manila. Look for the
        glowing Lock-Up sign and the steel cell door.
      </p>
      <iframe
        className="map__frame"
        title="Map showing Lock-Up Manila in Poblacion, Makati"
        src="https://www.google.com/maps?q=Lock-Up+Manila,+Matheus+Building,+5644+Don+Pedro,+Makati&z=17&hl=en&output=embed"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <div className="actions">
        <a
          href="https://maps.app.goo.gl/FxbqMYvcDTqCZnS47"
          target="_blank"
          rel="noreferrer"
          className="btn btn--primary"
        >
          Open in Google Maps
        </a>
        <a href="tel:+639608514003" className="btn btn--ghost">
          Call +63 960 851 4003
        </a>
      </div>
    </section>
  )
}

export default Map

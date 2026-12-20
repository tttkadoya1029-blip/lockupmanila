const images = Array.from({ length: 17 }, (_, i) => `/images/gallery-${String(i + 1).padStart(2, '0')}.jpg`)

function Gallery() {
  return (
    <section className="section">
      <p className="eyebrow">Gallery</p>
      <h1>Inside Lockup</h1>
      <p className="lead">
        A look at the bar, the food, and the nights at Lockup Manila. Follow{' '}
        <a href="https://www.instagram.com/lockupmanila/" target="_blank" rel="noreferrer">
          @lockupmanila
        </a>{' '}
        on Instagram for more.
      </p>
      <div className="grid grid--3 gallery">
        {images.map((src) => (
          <div key={src} className="gallery__item">
            <img src={src} alt="Lockup Manila" loading="lazy" />
          </div>
        ))}
      </div>
    </section>
  )
}

export default Gallery

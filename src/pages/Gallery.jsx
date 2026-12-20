const images = Array.from({ length: 6 }, (_, i) => i + 1)

function Gallery() {
  return (
    <section className="section">
      <p className="eyebrow">Gallery</p>
      <h1>Inside Lockup</h1>
      <div className="grid grid--3 gallery">
        {images.map((n) => (
          <div key={n} className="gallery__item" aria-hidden="true" />
        ))}
      </div>
    </section>
  )
}

export default Gallery

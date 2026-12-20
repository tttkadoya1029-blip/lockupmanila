function About() {
  return (
    <section className="section">
      <p className="eyebrow">Our Story</p>
      <h1>About Lockup Manila</h1>
      <p className="lead">
        Lockup Manila opened its unmarked door with a simple idea: the best nights
        happen behind closed doors. Step past the heavy prison gate and you&apos;ll find a
        full &quot;correctional&quot; theme — staff in prisoner and officer uniforms, cell-block
        corridors, and a bar built into the vault. Our team blends classic cocktail
        technique with Filipino flavors, while our kitchen reimagines late-night comfort
        food for the city that never sleeps.
      </p>
      <div className="about__photo">
        <img src="/images/gallery-09.jpg" alt="Lockup Manila interior" loading="lazy" />
      </div>
      <div className="grid grid--3">
        <div className="card">
          <h3>Est. 2022</h3>
          <p>Four years of unlocking Manila&apos;s nightlife, one cocktail at a time.</p>
        </div>
        <div className="card">
          <h3>Our Bar Team</h3>
          <p>Award-winning bartenders crafting originals alongside timeless classics.</p>
        </div>
        <div className="card">
          <h3>Our Kitchen</h3>
          <p>A Filipino comfort-food menu built to pair with every pour on our list.</p>
        </div>
      </div>
    </section>
  )
}

export default About

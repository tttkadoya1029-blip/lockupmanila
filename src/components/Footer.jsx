import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div>
          <img src="/logo.png" alt="Lock-Up Manila" className="brand__logo brand__logo--footer" width="96" height="96" />
          <p>Craft cocktails &amp; comfort food in the heart of Manila.</p>
          <p>
            <Link to="/about">About Lockup Manila</Link>
          </p>
        </div>
        <div>
          <p>
            <a
              href="https://maps.app.goo.gl/FxbqMYvcDTqCZnS47"
              target="_blank"
              rel="noreferrer"
            >
              Matheus Building, 5644 Don Pedro, Poblacion, Makati, 1210 Metro Manila, Philippines
            </a>
          </p>
          <p>Open daily 6:00 PM – 2:00 AM</p>
          <p>
            <a href="tel:+639608514003">+63 960 851 4003</a>
          </p>
        </div>
        <div>
          <p className="footer__social-label">Follow us</p>
          <p>
            <a href="https://www.instagram.com/lockupmanila/" target="_blank" rel="noreferrer">
              Instagram
            </a>
          </p>
          <p>
            <a href="https://www.facebook.com/profile.php?id=61597526023025" target="_blank" rel="noreferrer">
              Facebook
            </a>
          </p>
          <p>&copy; {new Date().getFullYear()} Lockup Manila. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div>
          <p className="brand brand--footer">LOCKUP MANILA</p>
          <p>Craft cocktails &amp; comfort food in the heart of Manila.</p>
        </div>
        <div>
          <p>123 Jupiter St, Makati City, Metro Manila</p>
          <p>Open daily 5:00 PM – 2:00 AM</p>
          <p>+63 2 8123 4567</p>
        </div>
        <div>
          <p>&copy; {new Date().getFullYear()} Lockup Manila. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

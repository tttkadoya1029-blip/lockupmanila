import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/about', label: 'About' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Reservations' },
]

function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <NavLink to="/" className="brand">
          LOCKUP <span>MANILA</span>
        </NavLink>
        <nav className="nav">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => (isActive ? 'nav__link nav__link--active' : 'nav__link')}
            >
              {link.label}
            </NavLink>
          ))}
          <span className="nav__social">
            <a
              href="https://www.instagram.com/lockupmanila/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              IG
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61597526023025"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
            >
              FB
            </a>
          </span>
        </nav>
      </div>
    </header>
  )
}

export default Header

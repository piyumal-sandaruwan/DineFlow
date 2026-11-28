import { useState } from 'react'
import { Link } from 'react-router-dom'
import { restaurantInfo } from '../../constants/restaurantInfo'

const navigation = [
  { label: 'Menu', href: '#menu' },
  { label: 'Our story', href: '#story' },
  { label: 'Visit', href: '#visit' },
]

function BrandMark() {
  return (
    <Link className="brand" to="/" aria-label={`${restaurantInfo.name} home`}>
      <span className="brand-mark" aria-hidden="true">g</span>
      <span className="brand-name">{restaurantInfo.name}<small>GOOD FOOD, GATHERED</small></span>
    </Link>
  )
}

export default function PublicLayout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <div className="announcement-bar">
        <span>Thoughtful food, made for sharing</span>
        <a href="#visit">Come find your table <span aria-hidden="true">↗</span></a>
      </div>
      <header className="site-header">
        <div className="header-inner">
          <BrandMark />
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
          <nav id="primary-navigation" className={`primary-navigation${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>
            ))}
            <a className="nav-cta" href="#visit" onClick={closeMenu}>Plan a visit <span aria-hidden="true">↗</span></a>
          </nav>
        </div>
      </header>
      {children}
      <footer className="site-footer">
        <div className="footer-main">
          <div>
            <BrandMark />
            <p className="footer-note">A little more care in every course.<br />A little more room around the table.</p>
          </div>
          <div className="footer-links" aria-label="Footer navigation">
            <a href="#menu">Menu</a>
            <a href="#story">Our story</a>
            <a href="#visit">Visit</a>
          </div>
          <a className="back-to-top" href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {restaurantInfo.name}</span>
          <span>Made for good company.</span>
        </div>
      </footer>
    </div>
  )
}

import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import logo from '../../assets/rishvi-logo.webp'
import { navLinks } from '../../data/navigation'
import './Header.css'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="header__logo" onClick={closeMenu}>
          <img src={logo} alt="Rishvi Hyper Commerce" />
        </Link>

        <nav className={`header__nav ${menuOpen ? 'is-open' : ''}`}>
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className="header__link"
              onClick={closeMenu}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/support" className="header__support" onClick={closeMenu}>
          Support
        </Link>

        <button
          type="button"
          className="header__toggle"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}

export default Header

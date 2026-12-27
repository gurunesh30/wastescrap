import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Magnet from '../react-bits/Magnet';
import { BUSINESS } from '../../data/site';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', to: '/#hero' },
  { label: 'Industry', to: '/#services' },
  { label: 'About', to: '/#about' },
  { label: 'Contact', to: '/contact' },
] as const;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const isActive = (to: string) => {
    if (to === '/contact') return pathname === '/contact';
    if (pathname !== '/') return false;
    return hash ? to.endsWith(hash) : to === '/#hero';
  };

  return (
    <header className="site-header">
      <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
        <div className="site-nav__bar">
          <Link to="/" className="site-nav__brand" onClick={() => setMenuOpen(false)}>
            <img
              src="/assets/main.png"
              alt="ScrapHome metal scrap collection logo"
              className="site-nav__logo"
              width={44}
              height={44}
            />
            <span className="site-nav__wordmark">{BUSINESS.wordmark}</span>
          </Link>

          <div className="site-nav__links">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`site-nav__link ${isActive(link.to) ? 'is-active' : ''}`}
                aria-current={isActive(link.to) ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="site-nav__actions">
            <Magnet padding={36} magnetStrength={4} maxOffset={6}>
              <a href={BUSINESS.phoneHref} className="site-nav__call">
                <span className="site-nav__call-symbol" aria-hidden="true">
                  &#9742;&#xFE0E;
                </span>
                <span className="site-nav__call-text">
                  <span className="site-nav__call-label">Call Now</span>
                  <span className="site-nav__call-number">{BUSINESS.phoneDisplay}</span>
                </span>
                <span className="site-nav__call-short">Call</span>
              </a>
            </Magnet>

            <button
              type="button"
              className="site-nav__toggle"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span className={`site-nav__burger ${menuOpen ? 'is-active' : ''}`} aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>

        <div id="mobile-nav-drawer" className="site-nav__mobile" hidden={!menuOpen}>
          <div className="site-nav__mobile-links">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`site-nav__mobile-link ${isActive(link.to) ? 'is-active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}

import { Link } from 'react-router-dom';
import { BUSINESS } from '../../data/site';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <div className="site-footer__logo-row">
            <img
              src="/assets/main.png"
              alt="ScrapHome Coimbatore logo"
              loading="lazy"
              className="site-footer__logo"
              width={52}
              height={52}
            />
            <span className="site-footer__name">{BUSINESS.name}</span>
          </div>
          <p className="site-footer__tagline">
            Turning waste into value. Building a sustainable tomorrow, today.
          </p>
        </div>

        <div className="site-footer__col">
          <h3>Quick Links</h3>
          <Link to="/#hero">Home</Link>
          <Link to="/#services">Services</Link>
          <Link to="/#materials">Materials</Link>
          <Link to="/#about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="site-footer__col">
          <h3>Services</h3>
          <Link to="/#services">Scrap Pickup</Link>
          <Link to="/#services">E-Waste</Link>
          <Link to="/#materials">Metal Scrap</Link>
          <Link to="/#services">Paper Scrap</Link>
        </div>

        <div className="site-footer__col">
          <h3>Contact</h3>
          <address className="site-footer__address">
            <strong>{BUSINESS.name}</strong>
            <br />
            {BUSINESS.addressLine1}
            <br />
            {BUSINESS.addressLine2}
            <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>
            <a href={BUSINESS.emailHref}>{BUSINESS.email}</a>
          </address>
        </div>
      </div>

      <div className="site-footer__bottom">
        <div className="container">
          <p>
            &copy; 2026 {BUSINESS.name}. All rights reserved. Built with{' '}
            <span className="site-footer__heart">&hearts;</span> for the planet.
          </p>
        </div>
      </div>
    </footer>
  );
}

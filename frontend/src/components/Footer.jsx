import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo';
import { site } from '../data/site';
import './Footer.css';

const IconFb = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
    <path d="M14 9h2.5V6.2C16.1 5.9 15 5.7 13.8 5.7 11.3 5.7 9.7 7.2 9.7 10v2H7.5v3h2.2V21h3v-6h2.4l.4-3h-2.8V10.3c0-.9.3-1.3 1.3-1.3Z" />
  </svg>
);

const IconIg = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <rect x="4" y="4" width="16" height="16" rx="4" />
    <circle cx="12" cy="12" r="3.5" />
    <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const IconWa = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.15 6.37 2.15 11.75c0 2.08.6 4.01 1.64 5.63L2 22l4.8-1.55a10.1 10.1 0 0 0 5.24 1.45h.01c5.46 0 9.89-4.37 9.89-9.75C21.94 6.37 17.5 2 12.04 2Zm5.74 13.9c-.24.68-1.4 1.25-1.93 1.33-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.82-4.2-4.97-4.39-.14-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.45.27-.29.59-.36.79-.36h.57c.18 0 .42-.07.66.5.24.58.82 2 .89 2.14.07.15.12.32.02.51-.1.2-.15.32-.29.49-.14.17-.3.38-.43.51-.14.14-.29.29-.12.56.16.27.72 1.19 1.55 1.93 1.07.95 1.97 1.24 2.25 1.38.28.14.44.12.6-.07.16-.2.7-.81.89-1.09.19-.27.38-.23.64-.14.26.1 1.66.78 1.95.92.28.14.47.21.54.33.07.12.07.69-.17 1.37Z" />
  </svg>
);

const IconMap = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" />
    <circle cx="12" cy="11" r="2.2" />
  </svg>
);

const mapsUrl =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(site.addressOneLine);

const Footer = () => (
  <footer className="footer">
    <div className="container footer__grid">
      <div className="footer__brand">
        <BrandLogo />
        <p className="footer__intro">
          Zar-e-Fishan Interiors creates refined residential and commercial spaces with
          premium materials, thoughtful planning and professional execution across Karachi.
        </p>
        <p className="footer__tagline">{site.tagline}</p>
      </div>

      <div className="footer__col">
        <h3>Quick Links</h3>
        <nav aria-label="Footer">
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Services</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/products">Products</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/contact">Contact Us</Link>
        </nav>
      </div>

      <div className="footer__col">
        <h3>Contact</h3>
        <ul className="footer__contact">
          <li>
            <span>Phone</span>
            <a href={site.phoneHref}>{site.phone}</a>
          </li>
          <li>
            <span>WhatsApp</span>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
            </a>
          </li>
          <li>
            <span>Email</span>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
          <li>
            <span>Address</span>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
              {site.addressOneLine}
            </a>
          </li>
        </ul>
      </div>

      <div className="footer__col">
        <h3>Connect</h3>
        <div className="footer__social">
          <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <IconFb />
          </a>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <IconIg />
          </a>
          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
          >
            <IconWa />
          </a>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" aria-label="Google Maps location">
            <IconMap />
          </a>
        </div>
        <p className="footer__social-note">Follow Zar-e-Fishan for project inspiration and updates.</p>
      </div>
    </div>

    <div className="footer__bottom">
      <div className="container footer__bottom-inner">
        <p>© 2026 Zar-E-Fishan Interiors. All Rights Reserved.</p>
        <p className="footer__powered">
          <a
            href="https://lexcoresolution.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__powered-link"
            aria-label="Powered by Lexcore Solutions (opens in a new tab)"
          >
            <span className="footer__powered-prefix">Powered By</span>{' '}
            <span className="footer__powered-brand">Lexcore Solutions</span>
          </a>
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;

import { useState } from 'react';
import { contactData, footerData, siteMeta } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { SocialIcon } from './Contact';
import './Footer.css';

export default function Footer() {
  const [windingUp, setWindingUp] = useState(false);
  const [ref, isVisible] = useReveal();

  const scrollToTop = () => {
    setWindingUp(true);
    window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setWindingUp(false);
    }, 90);
  };

  const activeSocials = contactData.socialLinks.filter((social) => social.url);

  return (
    <footer className="footer">
      <div className="container">
        <div
          ref={ref}
          className={`footer-shell glass-surface reveal${isVisible ? ' is-visible' : ''}`}
        >
          <div className="footer-brand-block">
            <a href="#home" className="footer-brand">
              {siteMeta.brandName}
            </a>
            <p className="footer-closing">{footerData.closing}</p>
          </div>

          <div className="footer-actions">
            {activeSocials.length > 0 && (
              <ul className="footer-socials" aria-label="Social media links">
                {activeSocials.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.url}
                      className="footer-social-link"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                    >
                      <SocialIcon id={social.id} />
                    </a>
                  </li>
                ))}
              </ul>
            )}

            <button
              type="button"
              className={`btn btn-secondary footer-top-btn${windingUp ? ' is-winding-up' : ''}`}
              onClick={scrollToTop}
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <span className="footer-top-arrow" aria-hidden="true">↑</span>
            </button>
          </div>
        </div>

        <p
          className={`footer-copy reveal${isVisible ? ' is-visible' : ''}`}
          style={{ '--reveal-delay': '60ms' }}
        >
          &copy; {siteMeta.copyrightYear} {siteMeta.brandName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

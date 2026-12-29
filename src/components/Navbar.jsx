import { useEffect, useRef, useState } from 'react';
import { navLinks, siteMeta } from '../data/portfolioData';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);

    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`navbar-wrap${scrolled ? ' is-scrolled' : ''}`}>
      <div className="navbar-pill">
        <a href="#home" className="navbar-brand" onClick={handleLinkClick}>
          {siteMeta.wordmark}
        </a>

        <nav
          id="primary-navigation"
          className="navbar-desktop"
          aria-label="Primary navigation"
        >
          <ul className="navbar-list">
            {navLinks.map((link, index) => (
              <li
                key={link.href}
                className="navbar-item"
                style={{ '--nav-delay': `${index * 35}ms` }}
              >
                <a
                  href={link.href}
                  className={`navbar-link${link.href === '#contact' ? ' navbar-link--cta' : ''}${activeHref === link.href ? ' is-active' : ''}`}
                  aria-current={activeHref === link.href ? 'true' : undefined}
                  onClick={handleLinkClick}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="navbar-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className={`hamburger${menuOpen ? ' is-open' : ''}`} aria-hidden="true" />
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={`navbar-mobile${menuOpen ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
      >
        <ul className="navbar-mobile-list">
          {navLinks.map((link, index) => (
            <li
              key={link.href}
              className="navbar-mobile-item"
              style={{ '--nav-delay': `${index * 35}ms` }}
            >
              <a
                href={link.href}
                className={`navbar-mobile-link${link.href === '#contact' ? ' navbar-mobile-link--cta' : ''}${activeHref === link.href ? ' is-active' : ''}`}
                aria-current={activeHref === link.href ? 'true' : undefined}
                onClick={handleLinkClick}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

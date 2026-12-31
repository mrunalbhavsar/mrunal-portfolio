import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { siteData } from '../data/site-data';
import './Navbar.css';

const MOBILE_BREAKPOINT = 980;

const PRIMARY_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/#about' },
  { label: 'Skills', to: '/#skills' },
  { label: 'Education', to: '/#education' },
];

const EXPLORE_LINKS = [
  { label: 'Projects', to: '/projects', desc: 'Case studies & live demos' },
  { label: 'Lab', to: '/lab', desc: '3D & UI experiments' },
  { label: 'Journal', to: '/journal', desc: 'Notes & process log' },
  { label: 'Now', to: '/now', desc: 'Current focus & studies' },
  { label: 'Uses', to: '/uses', desc: 'Verified codebase stack' },
  { label: 'Achievements', to: '/achievements', desc: 'Certs & timeline' },
  { label: 'Playground', to: '/playground', desc: '3 live interactive demos' },
];

const EXPLORE_PATHS = new Set(EXPLORE_LINKS.map((item) => item.to));

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [mobileExploreOpen, setMobileExploreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, hash } = useLocation();
  const toggleRef = useRef(null);
  const exploreBtnRef = useRef(null);
  const pillRef = useRef(null);
  const hoverCloseTimer = useRef(null);
  const hoverOpenTime = useRef(0);

  const isExploreActive =
    EXPLORE_PATHS.has(pathname) || pathname.startsWith('/projects/');
  const isContactActive = pathname === '/' && hash === '#contact';
  const pillExpanded = menuOpen || exploreOpen;

  // Close menus on navigation
  useEffect(() => {
    setMenuOpen(false);
    setExploreOpen(false);
    setMobileExploreOpen(false);
  }, [pathname, hash]);

  // Accessible Escape + outside click for the unified pill
  useEffect(() => {
    if (!pillExpanded) return undefined;

    const getFocusable = () => {
      if (!pillRef.current) return [];
      return Array.from(
        pillRef.current.querySelectorAll('a[href], button:not([disabled])')
      ).filter((el) => el.offsetParent !== null && el.tabIndex !== -1);
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (exploreOpen) {
          setExploreOpen(false);
          exploreBtnRef.current?.focus();
        } else {
          setMenuOpen(false);
          toggleRef.current?.focus();
        }
        return;
      }

      if (menuOpen && event.key === 'Tab') {
        const focusables = getFocusable();
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const handlePointerDown = (event) => {
      if (pillRef.current && !pillRef.current.contains(event.target)) {
        setMenuOpen(false);
        setExploreOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > MOBILE_BREAKPOINT) {
        setMenuOpen(false);
      } else {
        setExploreOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [pillExpanded, menuOpen, exploreOpen]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (hoverCloseTimer.current) window.clearTimeout(hoverCloseTimer.current);
    };
  }, []);

  const openExploreHover = () => {
    if (window.innerWidth <= MOBILE_BREAKPOINT) return;
    if (hoverCloseTimer.current) window.clearTimeout(hoverCloseTimer.current);
    if (!exploreOpen) {
      hoverOpenTime.current = Date.now();
      setExploreOpen(true);
    }
  };

  const closeExploreHover = () => {
    if (window.innerWidth <= MOBILE_BREAKPOINT) return;
    if (hoverCloseTimer.current) window.clearTimeout(hoverCloseTimer.current);
    hoverCloseTimer.current = window.setTimeout(() => setExploreOpen(false), 160);
  };

  const handleExploreClick = () => {
    if (exploreOpen && Date.now() - hoverOpenTime.current < 320) {
      return;
    }
    setExploreOpen((prev) => !prev);
  };

  const handleLinkClick = () => {
    setMenuOpen(false);
    setExploreOpen(false);
    setMobileExploreOpen(false);
  };

  const isPrimaryActive = (to) => {
    if (to === '/') return pathname === '/' && !hash;
    const targetHash = to.split('#')[1];
    return pathname === '/' && hash === `#${targetHash}`;
  };

  return (
    <header className={`navbar-wrap${scrolled ? ' is-scrolled' : ''}`}>
      <div
        ref={pillRef}
        className={`navbar-pill${pillExpanded ? ' is-open' : ''}${exploreOpen ? ' is-explore-open' : ''}`}
        onMouseLeave={closeExploreHover}
      >
        <div className="navbar-bar">
          <Link to="/" className="navbar-brand" onClick={handleLinkClick}>
            {siteData.meta.wordmark}
          </Link>

          <nav
            id="primary-navigation"
            className="navbar-desktop"
            aria-label="Primary navigation"
          >
            <ul className="navbar-list">
              {PRIMARY_LINKS.map((link) => {
                const active = isPrimaryActive(link.to);
                return (
                  <li key={link.to} className="navbar-item">
                    <Link
                      to={link.to}
                      className={`navbar-link${active ? ' is-active' : ''}`}
                      aria-current={active ? 'page' : undefined}
                      onClick={handleLinkClick}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}

              <li className="navbar-item" onMouseEnter={openExploreHover}>
                <button
                  ref={exploreBtnRef}
                  type="button"
                  className={`navbar-link navbar-dropdown-trigger${isExploreActive ? ' is-active' : ''}${exploreOpen ? ' is-open' : ''}`}
                  aria-expanded={exploreOpen}
                  aria-controls="explore-pill-panel"
                  onClick={handleExploreClick}
                >
                  Explore Everything
                  <svg
                    className="navbar-chevron"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
              </li>

              <li className="navbar-item">
                <Link
                  to="/#contact"
                  className={`navbar-link navbar-link--cta${isContactActive ? ' is-active' : ''}`}
                  aria-current={isContactActive ? 'location' : undefined}
                  onClick={handleLinkClick}
                >
                  Contact
                </Link>
              </li>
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

        {/* Desktop: the SAME main pill smoothly morphs downward to show Explore Everything */}
        <div
          id="explore-pill-panel"
          className={`navbar-explore-drawer${exploreOpen ? ' is-open' : ''}`}
          aria-hidden={!exploreOpen}
          onMouseEnter={openExploreHover}
        >
          <div className="navbar-explore-inner">
            <div className="navbar-explore-grid" role="group" aria-label="Explore Everything pages">
              {EXPLORE_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  tabIndex={exploreOpen ? 0 : -1}
                  className={({ isActive }) =>
                    `navbar-explore-card${isActive ? ' is-active' : ''}`
                  }
                  onClick={handleLinkClick}
                >
                  <span className="navbar-explore-title">{item.label}</span>
                  <span className="navbar-explore-desc">{item.desc}</span>
                </NavLink>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: compact whole-island expanding drawer inside the SAME .navbar-pill */}
        <div
          className={`navbar-island-drawer${menuOpen ? ' is-open' : ''}`}
          aria-hidden={!menuOpen}
        >
          <div className="navbar-island-inner">
            <nav id="mobile-navigation" aria-label="Mobile navigation">
              <div className="navbar-mobile-primary-grid">
                {PRIMARY_LINKS.map((link) => {
                  const active = isPrimaryActive(link.to);
                  return (
                    <Link
                      key={link.to}
                      to={link.to}
                      className={`navbar-mobile-chip${active ? ' is-active' : ''}`}
                      aria-current={active ? 'page' : undefined}
                      tabIndex={menuOpen ? 0 : -1}
                      onClick={handleLinkClick}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>

              <button
                type="button"
                className={`navbar-mobile-explore-btn${isExploreActive || mobileExploreOpen ? ' is-active' : ''}`}
                aria-expanded={mobileExploreOpen}
                aria-controls="mobile-explore-grid"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMobileExploreOpen((prev) => !prev)}
              >
                <span>Explore Everything</span>
                <svg
                  className={`navbar-chevron${mobileExploreOpen ? ' is-rotated' : ''}`}
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              <div
                id="mobile-explore-grid"
                className={`navbar-mobile-subdrawer${mobileExploreOpen ? ' is-open' : ''}`}
                aria-hidden={!mobileExploreOpen}
              >
                <div className="navbar-mobile-subinner">
                  <div className="navbar-mobile-subgrid">
                    {EXPLORE_LINKS.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        tabIndex={menuOpen && mobileExploreOpen ? 0 : -1}
                        className={({ isActive }) =>
                          `navbar-mobile-subchip${isActive ? ' is-active' : ''}`
                        }
                        onClick={handleLinkClick}
                      >
                        {item.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              </div>

              <Link
                to="/#contact"
                className={`navbar-mobile-cta${isContactActive ? ' is-active' : ''}`}
                aria-current={isContactActive ? 'location' : undefined}
                tabIndex={menuOpen ? 0 : -1}
                onClick={handleLinkClick}
              >
                Contact
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}

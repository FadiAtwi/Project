import { useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useBookings } from '../context/BookingContext';
import { Action, Arrow } from './Editorial';
import { OPENING_HOURS } from '../data/gymData';

const primaryLinks = [
  ['/about', 'The Club'],
  ['/services', 'Training'],
  ['/classes', 'Classes'],
  ['/schedule', 'Schedule'],
  ['/memberships', 'Membership'],
];

function Wordmark() {
  return <Link className="wordmark" to="/" aria-label="REP ROOM home">REP<span>ROOM</span><i>.</i></Link>;
}

function ClubFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Wordmark />
            <p>Independent strength and conditioning.<br />Beirut, Lebanon.</p>
          </div>
          <div>
            <h2>Explore</h2>
            <ul>
              {primaryLinks.map(([to, label]) => <li key={to}><Link to={to}>{label}</Link></li>)}
              <li><Link to="/project-research">Project research</Link></li>
            </ul>
          </div>
          <div>
            <h2>Your visit</h2>
            <ul>
              <li><Link to="/first-visit">First visit</Link></li>
              <li><Link to="/my-bookings">My bookings</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="footer-hours">
            <h2>Club hours</h2>
            <dl>
              {OPENING_HOURS.map(({ days, hours }) => (
                <div key={days}><dt>{days}</dt><dd>{hours}</dd></div>
              ))}
            </dl>
          </div>
        </div>
        <div className="footer-base"><small>© {new Date().getFullYear()} REP ROOM</small><span>BEIRUT, LEBANON</span></div>
      </div>
    </footer>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);
  const main = useRef(null);
  const menuButton = useRef(null);
  const [menuPath, setMenuPath] = useState(null);
  const menuOpen = menuPath === pathname;
  const { bookingCount } = useBookings();

  useLayoutEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    setMenuPath(null);
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  function closeMenuOnEscape(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuPath(null);
      menuButton.current?.focus();
    }
  }

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <header className="site-header" onKeyDown={closeMenuOnEscape}>
        <div className="container header-inner">
          <Wordmark />
          <nav id="site-navigation" className={menuOpen ? 'site-nav is-open' : 'site-nav'} aria-label="Main navigation">
            {primaryLinks.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                className={to === '/about' && pathname.startsWith('/club/') || to === '/services' && pathname === '/coaching' ? 'active' : undefined}
                onClick={() => setMenuPath(null)}
              >{label}</NavLink>
            ))}
            <div className="mobile-nav-extra">
              <NavLink to="/my-bookings" onClick={() => setMenuPath(null)}>My bookings{bookingCount > 0 ? ` (${bookingCount})` : ''}</NavLink>
              <NavLink to="/contact" onClick={() => setMenuPath(null)}>Contact</NavLink>
              <NavLink to="/first-visit" onClick={() => setMenuPath(null)}>First visit <Arrow /></NavLink>
            </div>
          </nav>
          <Action to="/first-visit" className="header-visit">Book a visit</Action>
          <button
            ref={menuButton}
            className="menu-toggle"
            type="button"
            aria-controls="site-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuPath(menuOpen ? null : pathname)}
          >{menuOpen ? 'Close' : 'Menu'}<span className={menuOpen ? 'menu-lines is-open' : 'menu-lines'} aria-hidden="true" /></button>
        </div>
      </header>
      <main ref={main} id="main-content" tabIndex={-1}><Outlet /></main>
      <ClubFooter />
    </>
  );
}


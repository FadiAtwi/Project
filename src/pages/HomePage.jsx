import { Link } from 'react-router-dom';
import { Action, Arrow, Photo, TextLink, VisitBand, usePageTitle } from '../components/Editorial';

const training = [
  { title: 'The strength floor', label: 'Open gym', image: 'floor', to: '/club/strength-floor', copy: 'Six racks, full platforms and room to run your own program.' },
  { title: 'Group classes', label: 'Small-group training', image: 'studio', to: '/classes', copy: 'Barbell work, conditioning and mobility in coach-led sessions.' },
  { title: 'Coaching', label: 'Work with a coach', image: 'coach', to: '/coaching', copy: 'Learn the lifts, refine your technique and get clear on what to work on next.' },
];

export default function HomePage() {
  usePageTitle();
  return (
    <>
      <section className="home-hero">
        <Photo name="hero" className="hero-backdrop" eager />
        <div className="container hero-inner">
          <div className="hero-content">
            <p className="eyebrow">Strength &amp; conditioning <span></span> Beirut</p>
            <h1>A room for<br />the <em>work.</em></h1>
            <p className="hero-intro">An independent training club in Beirut. Lift on your own, train with a coach, or find your rhythm in a small group.</p>
            <div className="cta-row">
              <Action to="/first-visit">Book a visit</Action>
              <Action to="/about" kind="outline">Explore the club</Action>
            </div>
          </div>
        </div>
      </section>
      <nav className="quick-nav" aria-label="Explore REP ROOM">
        <div className="container quick-nav-inner">
          <Link to="/about">The club <Arrow diagonal /></Link>
          <Link to="/schedule">Class timetable <Arrow diagonal /></Link>
          <Link to="/memberships">Membership options <Arrow diagonal /></Link>
        </div>
      </nav>
      <section className="section home-training">
        <div className="container">
          <div className="heading-split">
            <div><p className="eyebrow">Training at REP ROOM</p><h2>Make the floor yours.</h2></div>
            <p>Start with the basics, build on what you know, or bring a program of your own.</p>
          </div>
          <div className="editorial-cards">
            {training.map(({ title, label, image, to, copy }) => (
              <Link className="editorial-card" key={to} to={to}>
                <div className="card-media"><Photo name={image} /></div>
                <div className="card-heading"><div><p className="eyebrow">{label}</p><h3>{title}</h3></div><Arrow diagonal /></div>
                <p>{copy}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="home-club">
        <div className="container split-feature">
          <div className="split-photo"><Photo name="visit" alt="Warm wood reception desk and a view into the training floor" /></div>
          <div className="split-copy">
            <p className="eyebrow">Your first visit</p>
            <h2>Walk the floor.<br />Meet your coach.</h2>
            <p>Take a complimentary 30-minute visit. We’ll show you the equipment, talk through your goals and help you choose a place to start.</p>
            <TextLink to="/first-visit">See what to expect</TextLink>
          </div>
        </div>
      </section>
      <VisitBand title="Find your membership." description="Compare open gym access, coached classes and monthly check-ins." to="/memberships" action="Explore membership" />
    </>
  );
}


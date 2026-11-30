import { Link } from 'react-router-dom';
import { Action, Arrow, PageHero, Photo, VisitBand, usePageTitle } from '../components/Editorial';
import { OPENING_HOURS, SPACES } from '../data/gymData';

export default function AboutPage() {
  usePageTitle('The Club');
  return (
    <>
      <PageHero label="The Club · Beirut" title="Inside REP ROOM." intro="A strength floor, a group studio and a cardio zone, built around the way people actually train." image="hero">
        <Action to="/first-visit">Plan a visit</Action>
      </PageHero>
      <section className="section paper">
        <div className="container">
          <div className="heading-split"><h2>On the floor.</h2><p>See what’s available in each space and where to start when you arrive.</p></div>
          <div className="editorial-cards">
            {SPACES.map((space) => (
              <Link className="editorial-card" key={space.id} to={`/club/${space.id}`}>
                <div className="card-media"><Photo name={space.image} /></div>
                <div className="card-heading"><h3>{space.name}</h3><Arrow diagonal /></div>
                <p>{space.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container info-split">
          <div><p className="eyebrow">Beirut, Lebanon</p><h2>Club hours.</h2><p>Day lockers and filtered water are available when you train.</p></div>
          <dl className="line-list">
            {OPENING_HOURS.map(({ days, hours }) => <div key={days}><dt>{days}</dt><dd>{hours}</dd></div>)}
          </dl>
        </div>
      </section>
      <VisitBand />
    </>
  );
}


import { Link, useParams } from 'react-router-dom';
import { Action, Arrow, PageHero, Photo, TextLink, VisitBand, usePageTitle } from '../components/Editorial';
import { CLASSES } from '../data/gymData';
import NotFoundPage from './NotFoundPage';

export function ClassesPage() {
  usePageTitle('Classes');
  return (
    <>
      <PageHero label="Small-group classes" title="Train together." intro="Four formats, each with a clear focus. Find the session that fits your experience and how you want to move." image="studio">
        <Action to="/schedule">View timetable</Action>
      </PageHero>
      <section className="section paper">
        <div className="container">
          <div className="heading-split"><h2>Find your class.</h2><p>See the pace, duration and movements before choosing a spot on the timetable.</p></div>
          <div className="editorial-cards class-cards">
            {CLASSES.map((item) => (
              <Link className="editorial-card" key={item.id} to={`/classes/${item.id}`}>
                <div className="card-media"><Photo name={item.image} /></div>
                <div className="card-heading"><div><p className="eyebrow">{item.level} / {item.duration}</p><h3>{item.name}</h3></div><Arrow diagonal /></div>
                <p>{item.shortDescription}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <VisitBand />
    </>
  );
}

export function ClassPage() {
  const { classId } = useParams();
  const item = CLASSES.find(({ id }) => id === classId);
  if (!item) return <NotFoundPage />;
  return <ClassDetail item={item} />;
}

function ClassDetail({ item }) {
  usePageTitle(item.name);
  const query = new URLSearchParams({ class: item.name });
  return (
    <>
      <PageHero label="Group training" title={item.name} intro={item.shortDescription} image={item.image}>
        <Action to={`/schedule?${query}`}>Find a session</Action>
      </PageHero>
      <section className="section paper">
        <div className="container info-split">
          <div><TextLink to="/classes">All classes</TextLink><h2>In the session.</h2><p>{item.practicalNote}</p></div>
          <dl className="line-list">
            <div><dt>Level</dt><dd>{item.level}</dd></div>
            <div><dt>Duration</dt><dd>{item.duration}</dd></div>
            <div><dt>Space</dt><dd>{item.zone}</dd></div>
          </dl>
        </div>
      </section>
      <VisitBand title="Ready to train?" description={`See when ${item.name} is on the timetable.`} to={`/schedule?${query}`} action="Find a session" />
    </>
  );
}


import { Link, useParams } from 'react-router-dom';
import { Action, Arrow, PageHero, TextLink, VisitBand, usePageTitle } from '../components/Editorial';
import { SPACES } from '../data/gymData';
import NotFoundPage from './NotFoundPage';

export default function SpacePage() {
  const { spaceId } = useParams();
  const space = SPACES.find(({ id }) => id === spaceId);
  if (!space) return <NotFoundPage />;
  return <SpaceDetail space={space} />;
}

function SpaceDetail({ space }) {
  usePageTitle(space.name);
  return (
    <>
      <PageHero label="The Club" title={space.name} intro={space.summary} image={space.image}>
        <Action to="/first-visit">Walk the floor</Action>
      </PageHero>
      <section className="section paper">
        <div className="container info-split">
          <div><TextLink to="/about">Back to the club</TextLink><h2>What’s here.</h2></div>
          <ul className="ruled-list">{space.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
        </div>
      </section>
      <nav className="directory" aria-label="Other club spaces">
        <div className="container">
          {SPACES.filter(({ id }) => id !== space.id).map(({ id, name }) => <Link to={`/club/${id}`} key={id}>{name}<Arrow diagonal /></Link>)}
        </div>
      </nav>
      <VisitBand />
    </>
  );
}


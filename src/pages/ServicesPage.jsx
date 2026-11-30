import { Action, PageHero, Photo, TextLink, VisitBand, usePageTitle } from '../components/Editorial';
import { COACHES } from '../data/gymData';

const trainingOptions = [
  {
    name: 'Open gym',
    description: 'Run your own program on the strength floor or work on your engine in the cardio zone. Six racks, lifting platforms and dumbbells up to 40 kg give you plenty to work with.',
    image: 'floor',
    alt: 'Dumbbell rack and benches on the strength floor',
    to: '/club/strength-floor',
    link: 'Explore the strength floor',
  },
  {
    name: 'Small-group classes',
    description: 'Learn the basics, work under the bar, or build your conditioning. Groups stay small so your coach can help you adjust the weight, pace and movement.',
    image: 'studio',
    alt: 'Group strength training with kettlebells',
    to: '/classes',
    link: 'Find a class',
  },
  {
    name: 'Coaching',
    description: 'Get help with the lifts, choose a starting load or check that your program is still working for you. Start with an Intro Visit and talk it through with a coach.',
    image: 'coach',
    alt: 'A coach working with a member at a barbell rack',
    to: '/coaching',
    link: 'Explore coaching',
  },
];

export function ServicesPage() {
  usePageTitle('Training');
  return (
    <>
      <PageHero label="Training" title="Find your way to train." intro="Bring your own program, follow a coach-led class, or get help with a movement you want to learn." image="floor" />
      <section className="section paper">
        <div className="container feature-list">
          {trainingOptions.map(({ name, description, image, alt, to, link }) => (
            <article key={name} className="split-feature">
              <div className="split-photo"><Photo name={image} alt={alt} /></div>
              <div className="split-copy"><h2>{name}</h2><p>{description}</p><TextLink to={to}>{link}</TextLink></div>
            </article>
          ))}
        </div>
      </section>
      <VisitBand />
    </>
  );
}

export function CoachingPage() {
  usePageTitle('Coaching');
  return (
    <>
      <PageHero label="Training · Coaching" title="Get more from your sets." intro="Work with a coach on setup, technique and the right amount of load for where you are today." image="coach">
        <Action to="/first-visit">Meet a coach</Action>
      </PageHero>
      <section className="section paper">
        <div className="container">
          <div className="heading-split"><h2>On the coaching team.</h2><p>Meet the people who run the group floor and introduce new members to the club.</p></div>
          <div className="coach-list">
            {COACHES.map(({ id, name, role, specialties, bio }) => (
              <article key={id}><div><p className="eyebrow">{role}</p><h3>{name}</h3><p className="coach-specialties">{specialties}</p></div><p>{bio}</p></article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container info-split">
          <div><p className="eyebrow">All Access membership</p><h2>Check in monthly.</h2></div>
          <div><p>Take 25 minutes with a coach each month to review your progress, adjust your weights and decide what to focus on in the next block.</p><TextLink to="/memberships">Compare membership options</TextLink></div>
        </div>
      </section>
      <VisitBand />
    </>
  );
}


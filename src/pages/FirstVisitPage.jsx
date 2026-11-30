import { Action, INTRO_SCHEDULE, PageHero, TextLink, VisitBand, usePageTitle } from '../components/Editorial';

const steps = [
  ['Arrive ten minutes early.', 'Bring training shoes, comfortable clothes and a water bottle. You can leave your bag in a day locker and refill at the club.'],
  ['Get oriented.', 'Your coach will walk you through the strength floor, group studio and cardio zone. Ask about any piece of equipment you’d like to try.'],
  ['Choose a starting point.', 'Try a short movement check if you’d like, then talk through a first class or an open-gym routine that suits your goals.'],
];

export default function FirstVisitPage() {
  usePageTitle('First Visit');
  return (
    <>
      <PageHero label="First visit · 30 minutes · Complimentary" title="Start with a visit." intro="See the space, meet a coach and get a feel for how you’d train at REP ROOM." image="visit">
        <Action to={INTRO_SCHEDULE}>See intro visit times</Action>
      </PageHero>
      <section className="section paper">
        <div className="container info-split">
          <div><p className="eyebrow">When you arrive</p><h2>Your first half hour.</h2></div>
          <ol className="step-list">
            {steps.map(([title, copy], index) => (
              <li key={title}><span aria-hidden="true">0{index + 1}</span><div><h3>{title}</h3><p>{copy}</p></div></li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section">
        <div className="container info-split">
          <div><h2>Prefer to start with a class?</h2></div>
          <div><p>Strength Foundations covers squat, hinge, push and pull patterns in a group of up to eight. Your coach will help you set up the rack and find a comfortable starting weight.</p><TextLink to="/classes/strength-foundations">Explore Strength Foundations</TextLink></div>
        </div>
      </section>
      <VisitBand title="Pick a time to come in." description="Intro Visits are available throughout the sample week." to={INTRO_SCHEDULE} action="See intro visit times" />
    </>
  );
}


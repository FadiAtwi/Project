import { Action, PageHero, VisitBand, usePageTitle } from '../components/Editorial';
import { MEMBERSHIPS } from '../data/gymData';

export default function MembershipsPage() {
  usePageTitle('Membership');
  return (
    <>
      <PageHero label="Membership" title="Build your week." intro="Start with open access to the strength floor and cardio zone. Choose how much group training and coaching you want alongside it." image="floor">
        <Action to="/first-visit">Visit before you choose</Action>
      </PageHero>
      <section className="section paper">
        <div className="container">
          <div className="heading-split"><h2>Three ways to join.</h2><p>Every plan includes gym access, day lockers and the mobility area during club hours. Prices are fictional and shown in USD.</p></div>
          <div className="plan-grid">
            {MEMBERSHIPS.map((plan) => (
              <article className="plan-card" key={plan.id}>
                <p className="eyebrow">{plan.tag}</p>
                <h3>{plan.name}</h3>
                <p className="plan-price"><strong>${plan.monthlyPrice}</strong> / month</p>
                <p>{plan.bestFor}</p>
                <ul>{plan.includes.map((item) => <li key={item}>{item}</li>)}</ul>
                <Action to={`/contact?plan=${plan.id}`} kind="outline">Ask about {plan.name}</Action>
              </article>
            ))}
          </div>
        </div>
      </section>
      <VisitBand title="Try the floor first." />
    </>
  );
}


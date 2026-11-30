import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageHero, TextLink, usePageTitle } from '../components/Editorial';
import { MEMBERSHIPS, OPENING_HOURS } from '../data/gymData';

export default function ContactPage() {
  usePageTitle('Contact');
  const [searchParams] = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const plan = MEMBERSHIPS.find(({ id }) => id === searchParams.get('plan'));

  return (
    <>
      <PageHero label="Contact · Beirut" title="Talk to the club." intro="Questions about the first visit, classes or the membership that fits your routine? Start here." />
      <section className="section paper">
        <div className="container contact-grid">
          <div>
            <h2>Club hours.</h2>
            <dl className="line-list">
              {OPENING_HOURS.map(({ days, hours }) => <div key={days}><dt>{days}</dt><dd>{hours}</dd></div>)}
            </dl>
            <TextLink to="/first-visit">Plan a first visit</TextLink>
          </div>
          <div>
            <h2>{plan ? `Ask about ${plan.name}.` : 'Write an inquiry.'}</h2>
            <p id="contact-note" className="form-note">Preview form. Submissions stay in this browser session.</p>
            <form
              className="contact-form"
              aria-describedby="contact-note"
              onChange={() => setSubmitted(false)}
              onSubmit={(event) => {
                event.preventDefault();
                if (event.currentTarget.elements.message.value.trim().length < 10) {
                  event.currentTarget.elements.message.setCustomValidity('Enter at least 10 characters about your inquiry.');
                  event.currentTarget.reportValidity();
                  return;
                }
                setSubmitted(true);
              }}
            >
              <div className="field-group">
                <label className="field-label" htmlFor="contact-name">Name</label>
                <input className="field-input" id="contact-name" name="name" autoComplete="name" required />
              </div>
              <div className="field-group">
                <label className="field-label" htmlFor="contact-email">Email</label>
                <input className="field-input" id="contact-email" name="email" type="email" autoComplete="email" required />
              </div>
              <div className="field-group">
                <label className="field-label" htmlFor="contact-message">Message</label>
                <textarea className="field-textarea" id="contact-message" name="message" rows="5" minLength={10} required onInput={(event) => event.currentTarget.setCustomValidity('')} />
              </div>
              <div><button type="submit" className="btn btn-ink">Preview inquiry <span aria-hidden="true">→</span></button></div>
            </form>
            <div role="status" aria-live="polite">{submitted && <p className="status-banner">Your inquiry passed validation. This preview keeps it on your device.</p>}</div>
          </div>
        </div>
      </section>
    </>
  );
}


import { useState } from 'react';
import { Action, INTRO_SCHEDULE, PageHero, TextLink, usePageTitle } from '../components/Editorial';
import SessionRow from '../components/SessionRow';
import { useBookings } from '../context/BookingContext';

export default function MyBookingsPage() {
  usePageTitle('My Bookings');
  const { bookedSessions, cancelBooking } = useBookings();
  const [notice, setNotice] = useState(null);

  function handleCancel(sessionId) {
    const { session } = cancelBooking(sessionId);
    if (session) setNotice(`Canceled ${session.className} on ${session.day}, ${session.time}.`);
  }

  return (
    <>
      <PageHero label="My bookings" title="Your training diary." intro="View or cancel the sample sessions you’ve saved in this browser.">
        <Action to="/schedule">Browse the timetable</Action>
      </PageHero>
      <section className="section paper timetable-section">
        <div className="container">
          <div role="status">{notice && <div className="status-banner">{notice}</div>}</div>
          {bookedSessions.length ? (
            <>
              <div className="day-heading-bar"><h2>Saved sessions ({bookedSessions.length})</h2></div>
              <ul className="session-list">
                {bookedSessions.map((session) => <SessionRow key={session.id} session={session} mode="bookings" onCancel={handleCancel} />)}
              </ul>
            </>
          ) : (
            <div className="empty-state">
              <h2>No saved sessions yet.</h2>
              <p>Choose a class or book a complimentary Intro Visit from the timetable.</p>
              <div className="cta-row">
                <Action to="/schedule" kind="ink">Find a class</Action>
                <TextLink to={INTRO_SCHEDULE}>See intro visit times</TextLink>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}


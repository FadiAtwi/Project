import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Action, INTRO_SCHEDULE, PageHero, TextLink, usePageTitle } from '../components/Editorial';
import SessionRow from '../components/SessionRow';
import { useBookings } from '../context/BookingContext';
import { CLASS_FILTER_OPTIONS, DAYS_OF_WEEK, LEVEL_FILTER_OPTIONS } from '../data/gymData';

const filters = [
  { key: 'day', label: 'Day', all: 'All days', options: DAYS_OF_WEEK },
  { key: 'class', label: 'Class', all: 'All classes and visits', options: CLASS_FILTER_OPTIONS },
  { key: 'level', label: 'Level', all: 'Any level', options: LEVEL_FILTER_OPTIONS },
];

export default function SchedulePage() {
  usePageTitle('Class Schedule');
  const { sessions, bookingCount, bookSession } = useBookings();
  const [searchParams, setSearchParams] = useSearchParams();
  const [feedback, setFeedback] = useState(null);
  const selections = Object.fromEntries(filters.map(({ key, options }) => {
    const value = searchParams.get(key);
    return [key, options.includes(value) ? value : ''];
  }));

  const hasActiveFilters = Object.values(selections).some(Boolean);
  const filteredSessions = sessions.filter((session) =>
    (!selections.day || selections.day === session.day) &&
    (!selections.class || selections.class === session.className) &&
    (!selections.level || selections.level === session.level)
  );
  const groups = DAYS_OF_WEEK.map((day) => ({
    day,
    items: filteredSessions.filter((session) => session.day === day),
  })).filter(({ items }) => items.length);

  function updateFilter(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next, { replace: true });
  }

  function resetFilters() {
    setSearchParams({}, { replace: true });
  }

  function handleBook(sessionId) {
    const result = bookSession(sessionId);
    if (result.ok) {
      const { className, day, time } = result.session;
      setFeedback(`${className} on ${day}, ${time}, was saved to your bookings.`);
    }
  }

  return (
    <>
      <PageHero label="Schedule · Monday–Saturday" title="Find your next session." intro="Browse by day, class or level. Intro Visits are complimentary and take 30 minutes.">
        <Action to="/my-bookings" kind="outline">My bookings{bookingCount ? ` (${bookingCount})` : ''}</Action>
      </PageHero>
      <section className="section paper timetable-section">
        <div className="container">
          <p className="schedule-note">Sample timetable. Bookings and availability are saved in this browser.</p>
          <div aria-live="polite" aria-atomic="true">
            {feedback && <div className="status-banner"><span>{feedback}</span><TextLink to="/my-bookings">View my bookings</TextLink></div>}
          </div>
          <form className="filter-bar" aria-label="Filter timetable" onSubmit={(event) => event.preventDefault()}>
            {filters.map(({ key, label, all, options }) => (
              <div className="field-group" key={key}>
                <label className="field-label" htmlFor={`filter-${key}`}>{label}</label>
                <select className="field-select" id={`filter-${key}`} value={selections[key]} onChange={(event) => updateFilter(key, event.target.value)}>
                  <option value="">{all}</option>
                  {options.map((option) => <option value={option} key={option}>{option}</option>)}
                </select>
              </div>
            ))}
            <button type="button" className="btn btn-outline" onClick={resetFilters} disabled={!hasActiveFilters}>Reset filters</button>
          </form>
          <div className="schedule-meta">
            <p role="status">{filteredSessions.length} {filteredSessions.length === 1 ? 'session' : 'sessions'}</p>
            {selections.class !== 'Intro Visit' && <TextLink to={INTRO_SCHEDULE}>Show intro visits</TextLink>}
          </div>
          {groups.length === 0 ? (
            <div className="empty-state">
              <h2>No matching sessions.</h2>
              <p>Try a different day, class or level.</p>
              <button type="button" className="btn btn-ink" onClick={resetFilters}>Reset filters</button>
            </div>
          ) : groups.map(({ day, items }) => (
            <section key={day} className="day-group" aria-labelledby={`heading-${day}`}>
              <div className="day-heading-bar"><h2 id={`heading-${day}`}>{day}</h2></div>
              <ul className="session-list">{items.map((session) => <SessionRow key={session.id} session={session} onBook={handleBook} />)}</ul>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}


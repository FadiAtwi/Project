import { Link } from 'react-router-dom';
import { CLASSES } from '../data/gymData';

export default function SessionRow({ session, mode = 'schedule', onBook, onCancel }) {
  const { id, day, time, className, coach, level, currentSpotsLeft, isBooked, isFull, isFreeIntro } = session;
  const classId = CLASSES.find(({ name }) => name === className)?.id;
  const detailPath = classId ? `/classes/${classId}` : '/first-visit';
  const bookingLabel = `${className} on ${day} at ${time}`;
  const displayAvailability = mode === 'schedule';
  const spotsLabel = currentSpotsLeft === 1 ? '1 spot left' : `${currentSpotsLeft} spots left`;

  return (
    <li className="session-row" data-session-id={id}>
      <div className="session-time-block"><span>{day}</span><strong>{time}</strong></div>
      <div className="session-title-block">
        <div className="session-class-line">
          <Link to={detailPath}>{className}</Link>
          {isFreeIntro && <span className="session-free">Complimentary</span>}
        </div>
        <span className="session-coach">{coach}</span>
      </div>
      <span className="session-level">{level}</span>
      {displayAvailability && <span className="session-spots">{isFull ? 'Full' : spotsLabel}</span>}
      <div className="session-action-cell">
        {mode === 'bookings' ? (
          <button type="button" className="btn btn-outline" onClick={() => onCancel(id)} aria-label={`Cancel booking for ${bookingLabel}`}>Cancel booking</button>
        ) : isBooked ? (
          <Link to="/my-bookings" className="btn btn-outline" aria-label={`Manage booking for ${bookingLabel}`}>Manage booking</Link>
        ) : isFull ? (
          <button type="button" className="btn btn-outline" disabled aria-label={`${bookingLabel} is full`}>Session full</button>
        ) : (
          <button type="button" className="btn btn-ink" onClick={() => onBook(id)} aria-label={`Book ${bookingLabel}`}>{isFreeIntro ? 'Book intro' : 'Book session'}</button>
        )}
      </div>
    </li>
  );
}


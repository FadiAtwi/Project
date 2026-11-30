import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { SAMPLE_WEEK_SESSIONS } from '../data/gymData';

const STORAGE_KEY = 'rep_room_booked_sessions_v1';

const BookingContext = createContext(null);

function loadValidBookedIds() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    // Keep only unique IDs that exist in the static dataset and actually had at least 1 base spot
    const validBookableIds = new Set(
      SAMPLE_WEEK_SESSIONS.filter((s) => s.spotsLeft > 0).map((s) => s.id)
    );
    const seen = new Set();
    const cleaned = [];
    for (const id of parsed) {
      if (typeof id === 'string' && validBookableIds.has(id) && !seen.has(id)) {
        seen.add(id);
        cleaned.push(id);
      }
    }
    return cleaned;
  } catch {
    return [];
  }
}

function saveBookedIds(ids) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota / privacy-mode errors gracefully
  }
}

export function BookingProvider({ children }) {
  const [bookedIds, setBookedIds] = useState(() => loadValidBookedIds());

  useEffect(() => {
    function handleStorage(event) {
      if (event.key === STORAGE_KEY) {
        setBookedIds(loadValidBookedIds());
      }
    }
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const bookSession = (sessionId) => {
    const target = SAMPLE_WEEK_SESSIONS.find((s) => s.id === sessionId);
    if (!target) {
      return { ok: false, reason: 'not_found' };
    }
    if (target.spotsLeft <= 0) {
      return { ok: false, reason: 'full' };
    }
    if (bookedIds.includes(sessionId)) {
      return { ok: false, reason: 'duplicate' };
    }

    setBookedIds((prev) => {
      if (prev.includes(sessionId)) return prev;
      const next = [...prev, sessionId];
      saveBookedIds(next);
      return next;
    });

    return { ok: true, session: target };
  };

  const cancelBooking = (sessionId) => {
    const target = SAMPLE_WEEK_SESSIONS.find((s) => s.id === sessionId);
    setBookedIds((prev) => {
      if (!prev.includes(sessionId)) return prev;
      const next = prev.filter((id) => id !== sessionId);
      saveBookedIds(next);
      return next;
    });
    return { ok: true, session: target || null };
  };

  const sessions = useMemo(() => {
    const bookedSet = new Set(bookedIds);
    return SAMPLE_WEEK_SESSIONS.map((session) => {
      const isBooked = bookedSet.has(session.id);
      const currentSpotsLeft = Math.max(
        0,
        session.spotsLeft - (isBooked ? 1 : 0)
      );
      const isFull = session.spotsLeft <= 0;
      return {
        ...session,
        isBooked,
        currentSpotsLeft,
        isFull,
      };
    });
  }, [bookedIds]);

  const bookedSessions = useMemo(
    () => sessions.filter((session) => session.isBooked),
    [sessions]
  );

  const value = useMemo(
    () => ({
      sessions,
      bookedIds,
      bookedSessions,
      bookingCount: bookedSessions.length,
      bookSession,
      cancelBooking,
    }),
    [sessions, bookedIds, bookedSessions]
  );

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
}

export function useBookings() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBookings must be used within a BookingProvider');
  }
  return context;
}

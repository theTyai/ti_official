// src/features/events/index.js – events: data, cards, the details sheet, the home-page
// popup and the full event portal (AWS Community Day Bhopal 2026).
import './events.css';

export { EVENTS, EVENT_CATEGORIES } from './data/events';
export { exactDate, isUpcoming, getCountdown, useCountdown } from './eventDates';
export { default as EventCard } from './EventCard';
export { default as EventModal } from './EventModal';
export { default as EventPromo } from './EventPromo';

// The page itself is its own chunk, loaded on first visit (see src/app/App.jsx).
export const loadEventsPage = () => import('./EventsPage');

// src/features/guests/index.js – distinguished guests and the Guests page.
export { GUESTS } from './guests';

// The page itself is its own chunk, loaded on first visit (see src/app/App.jsx).
export const loadGuestsPage = () => import('./GuestsPage');

// src/features/buzz/index.js – the Bharat Buzz series: stories, cards and its page.
export { BUZZ_ITEMS, ECI_RECOGNITION, LEAD_STORY_ID, HOME_SIDE_STORY_IDS } from './buzz';
export { default as BuzzCard, buzzCategory } from './BuzzCard';
export { default as MedalStrip } from './MedalStrip';

// The page itself is its own chunk, loaded on first visit (see src/app/App.jsx).
export const loadBharatBuzzPage = () => import('./BharatBuzzPage');

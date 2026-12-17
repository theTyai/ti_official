// src/features/sampark/index.js – how to join and every way to reach the chapter (#/sampark).

// The page itself is its own chunk, loaded on first visit (see src/app/App.jsx).
export const loadSamparkPage = () => import('./SamparkPage');

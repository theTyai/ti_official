// src/features/about/index.js – the chapter's story page (#/about).

// The page itself is its own chunk, loaded on first visit (see src/app/App.jsx).
export const loadAboutPage = () => import('./AboutPage');

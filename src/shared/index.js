// src/shared/index.js – everything that more than one feature uses.
// Import from here: `import { PageHero, Reveal, useApp } from '../../shared';`

// Routing and app-wide state
export { PAGES, PAGE_LABEL, parseHash, hashFor } from './router';
export { AppContext, useApp } from './context';

// Layout and UI
export { default as Navbar } from './components/Navbar';
export { default as Footer } from './components/Footer';
export { default as GlobalBackground } from './components/GlobalBackground';
export { default as PageCurtain } from './components/PageCurtain';
export { default as PageHero } from './components/PageHero';
export { default as Sheet } from './components/Sheet';
export { default as HeritageMap } from './components/HeritageMap';
export { default as FlagWord } from './components/FlagWord';
export { default as ImageWithFallback } from './components/ImageWithFallback';
export { InstagramIcon, LinkedInIcon } from './components/BrandIcons';
export { Toran, Mandala, ArchFrame } from './components/Ornaments';

// Animation building blocks (Reveal, Stagger, SectionHeader, variants …)
export * from './components/motion';

// Hooks
export { useActiveSection, SECTION_IDS } from './hooks/useActiveSection';
export { useCountUp } from './hooks/useCountUp';
export { useCopy } from './hooks/useCopy';
export { useDialog } from './hooks/useDialog';
export { useMediaQuery } from './hooks/useMediaQuery';

// Chapter-wide content
export { JOIN_FORM_URL, INSTAGRAM_URL, INSTAGRAM_HANDLE, CONTACT_EMAIL, DEVELOPER } from './data/site';
export { JOIN_STEPS, JOIN_MAILTO } from './data/join';
export { STATS, STAT } from './data/stats';
export { INDIA_PATH, BHOPAL } from './data/indiaPath';

// Utilities
export { getAssetUrl } from './utils/assets';

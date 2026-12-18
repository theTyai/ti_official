// src/app/App.jsx – the app shell: hash routing, the fixed background, navbar and
// footer, page transitions, the intro and the upcoming-event popup.
// Every page except Home is its own chunk: it loads when first opened, and all of
// them are fetched in the background once the home page has settled, so later
// page changes are instant.
import { useState, useEffect, useRef, useCallback, useMemo, lazy, Suspense } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { Navbar, Footer, GlobalBackground, PageCurtain, ScrollProgress, BackToTop, EASE_OUT, AppContext, parseHash, hashFor } from '../shared';
import { HomePage, scrollToSection } from '../features/home';
import { EventPromo, loadEventsPage } from '../features/events';
import { loadAboutPage } from '../features/about';
import { loadBharatBuzzPage } from '../features/buzz';
import { loadGuestsPage } from '../features/guests';
import { loadTeamPage } from '../features/team';
import { loadSamparkPage } from '../features/sampark';
import { Intro } from '../features/intro';

/** A lazily loaded page that can also be fetched ahead of time with `.preload()`. */
function lazyPage(load) {
  const Page = lazy(load);
  Page.preload = load;
  return Page;
}

const PAGES = {
  about: lazyPage(loadAboutPage),
  events: lazyPage(loadEventsPage),
  buzz: lazyPage(loadBharatBuzzPage),
  guests: lazyPage(loadGuestsPage),
  team: lazyPage(loadTeamPage),
  sampark: lazyPage(loadSamparkPage),
};

/** Fetch every page chunk while the browser is idle. */
function usePrefetchPages(enabled) {
  useEffect(() => {
    if (!enabled) return undefined;
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 1200));
    const cancel = window.cancelIdleCallback || clearTimeout;
    const id = idle(() => Object.values(PAGES).forEach((p) => p.preload().catch(() => {})), { timeout: 4000 });
    return () => cancel(id);
  }, [enabled]);
}

// `transform` and `opacity` only: the browser runs these off the main thread, so the
// transition stays smooth while the new page renders.
const pageTransition = {
  initial: { opacity: 0, transform: 'translateY(28px)' },
  animate: { opacity: 1, transform: 'none', transition: { duration: 0.6, delay: 0.15, ease: EASE_OUT } },
  exit: { opacity: 0, transform: 'translateY(-12px)', transition: { duration: 0.25, ease: 'easeIn' } },
};

// The intro plays on every full load of the home page, never on internal navigation
// (it only ever mounts once, when the app starts) and not on deep links.
function shouldShowIntro(route) {
  return route.page === 'home' && !route.section;
}

export default function App() {
  const [route, setRoute] = useState(() => parseHash());
  const [scrollTarget, setScrollTarget] = useState(() => route.section);
  const scrollTargetRef = useRef(route.section);
  const detailPushed = useRef(false);
  const [showIntro, setShowIntro] = useState(() => shouldShowIntro(route));
  const [introDone, setIntroDone] = useState(() => !showIntro);

  // Browser back / forward and typed URLs
  useEffect(() => {
    const onHash = () => {
      const next = parseHash();
      setRoute((prev) => {
        if (next.page === 'home' && next.section) {
          if (prev.page === 'home') scrollToSection(next.section);
          else { scrollTargetRef.current = next.section; setScrollTarget(next.section); }
        }
        if (!next.id) detailPushed.current = false;
        return next;
      });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  /** Go to a page (and optionally a home-page section). */
  const navigate = useCallback((page, sectionId = null) => {
    if (page === 'home') {
      if (route.page === 'home') {
        scrollToSection(sectionId);
        if (window.location.hash !== '#/' && window.location.hash !== '') history.replaceState(null, '', '#/');
        return;
      }
      scrollTargetRef.current = sectionId;
      setScrollTarget(sectionId);
      window.location.hash = '#/';
      return;
    }
    if (page === route.page && !route.id) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    PAGES[page]?.preload().catch(() => {}); // start loading while the old page fades out
    scrollTargetRef.current = null;
    window.location.hash = hashFor(page);
  }, [route]);

  /** Open a detail view (event, story, guest) with its own URL. */
  const openDetail = useCallback((page, id) => {
    detailPushed.current = route.page === page;
    window.location.hash = hashFor(page, id);
  }, [route.page]);

  /** Close a detail view, returning to the listing exactly as it was. */
  const closeDetail = useCallback((page) => {
    if (detailPushed.current) { detailPushed.current = false; history.back(); return; }
    history.replaceState(null, '', hashFor(page));
    setRoute({ page, id: null, section: null });
  }, []);

  const clearScrollTarget = useCallback(() => {
    scrollTargetRef.current = null;
    setScrollTarget(null);
  }, []);

  const revealPage = useCallback(() => setIntroDone(true), []);
  const endIntro = useCallback(() => { setShowIntro(false); setIntroDone(true); }, []);

  const ctx = useMemo(() => ({ route, navigate, openDetail, closeDetail, introDone }), [route, navigate, openDetail, closeDetail, introDone]);

  usePrefetchPages(introDone);

  const page = route.page;
  const Page = PAGES[page];
  const content = Page
    ? <Suspense fallback={<div className="page-loading" aria-busy="true" />}><Page /></Suspense>
    : <HomePage scrollTarget={scrollTarget} onScrolled={clearScrollTarget} />;

  return (
    <AppContext.Provider value={ctx}>
      <MotionConfig reducedMotion="user">
        <div style={{ minHeight: '100vh', position: 'relative' }}>
          <a href="#main-content" className="skip-link">Skip to content</a>
          <ScrollProgress />
          <GlobalBackground page={page} ready={introDone} />

          <Navbar />

          <main id="main-content" style={{ position: 'relative', zIndex: 1 }}>
            <AnimatePresence
              mode="wait"
              initial={false}
              onExitComplete={() => {
                // New page: start at the top unless a section was requested.
                if (!scrollTargetRef.current) window.scrollTo({ top: 0, behavior: 'instant' });
              }}
            >
              <motion.div key={page} {...pageTransition}>
                {content}
              </motion.div>
            </AnimatePresence>
          </main>

          <Footer />
          <BackToTop />
          <PageCurtain page={page} />

          {/* Upcoming-event invitation: home page only, after the intro and hero. */}
          {!showIntro && <EventPromo />}

          {showIntro && (
            <Intro onReveal={revealPage} onDone={endIntro} />
          )}
        </div>
        <Analytics />
      </MotionConfig>
    </AppContext.Provider>
  );
}

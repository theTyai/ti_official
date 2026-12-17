// src/shared/hooks/useActiveSection.js
// Tracks which home-page section is under the navbar, for highlighting.
// Section positions are measured once (and again whenever the page changes
// height), so scrolling only compares numbers and never forces a layout.
// Scroll position is used rather than IntersectionObserver thresholds so that
// very tall sections (Events, Bharat Buzz, Guests) still register.
import { useEffect, useState } from 'react';

export const SECTION_IDS = ['home', 'about', 'why', 'events', 'buzz', 'guests', 'join', 'contact'];

export function useActiveSection(currentPage = 'home') {
  const [active, setActive] = useState('home');

  useEffect(() => {
    if (currentPage !== 'home') return undefined;

    let tops = [];
    let pageHeight = 0;
    let rafId = null;

    const measure = () => {
      const y = window.scrollY;
      tops = SECTION_IDS
        .map((id) => [id, document.getElementById(id)])
        .filter(([, el]) => el)
        .map(([id, el]) => [id, el.getBoundingClientRect().top + y]);
      pageHeight = document.documentElement.scrollHeight;
    };
    const compute = () => {
      rafId = null;
      const y = window.scrollY;
      const probe = y + window.innerHeight * 0.35; // a line 35% down the screen
      let current = 'home';
      for (const [id, top] of tops) if (top <= probe) current = id;
      // At the very bottom, the footer is the active section.
      if (window.innerHeight + y >= pageHeight - 4) current = 'contact';
      setActive(current);
    };
    const onScroll = () => {
      if (rafId == null) rafId = requestAnimationFrame(compute);
    };
    const remeasure = () => { measure(); onScroll(); };

    // Sections mount during the page transition and grow as images load.
    const ro = new ResizeObserver(remeasure);
    ro.observe(document.body);
    const timers = [450, 900].map((ms) => setTimeout(remeasure, ms));
    remeasure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', remeasure);
    return () => {
      timers.forEach(clearTimeout);
      ro.disconnect();
      if (rafId != null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', remeasure);
    };
  }, [currentPage]);

  return active;
}

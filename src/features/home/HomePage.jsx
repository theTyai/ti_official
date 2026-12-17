// src/features/home/HomePage.jsx – the landing page (#/), its sections top to bottom.
// It scrolls to a requested section right after it mounts (e.g. clicking
// "Why Us" from the Events page).
import { useEffect } from 'react';
import { Toran } from '../../shared';
import Hero from './sections/Hero';
import About from './sections/About';
import WhyUs from './sections/WhyUs';
import Events from './sections/Events';
import BharatBuzz from './sections/BharatBuzz';
import Guests from './sections/Guests';
import CTA from './sections/CTA';

export function scrollToSection(id, behavior = 'smooth') {
  if (!id || id === 'home') {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior });
}

const Divider = () => <div className="section-inner"><Toran className="divider-toran" count={25} width={1200} /></div>;

export default function HomePage({ scrollTarget, onScrolled }) {
  useEffect(() => {
    if (!scrollTarget) return undefined;
    const id = requestAnimationFrame(() => {
      scrollToSection(scrollTarget, 'instant');
      onScrolled();
    });
    return () => cancelAnimationFrame(id);
  }, [scrollTarget, onScrolled]);

  return (
    <>
      <Hero />
      <About />
      <WhyUs />
      <Divider />
      <Events />
      <BharatBuzz />
      <Divider />
      <Guests />
      <CTA />
    </>
  );
}

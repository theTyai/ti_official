// src/features/events/EventPromo.jsx – a popup on the home page that invites visitors
// to an upcoming event (today: AWS Community Day Bhopal 2026).
// It opens when the visitor scrolls down past the hero (after the intro has
// finished), or after `promo.fallbackMs` on the home page if they never scroll.
// It is shown only while the event is upcoming and its data has
// `detail.promo.enabled`. "Explore & register" opens our own event portal
// (#/events/<id>), which then links on to KonfHub.
// Closing it (✕, "Maybe later", Escape or the backdrop) hides it for the rest of
// this visit (sessionStorage), so it comes back in a new tab or browser session.
// Layout: on laptops a two-column card (poster panel | details); on phones a
// bottom sheet with the poster and title in a navy header and full-width buttons.
import { useEffect, useRef, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Calendar, MapPin, Clock, X } from 'lucide-react';
import { ImageWithFallback, Mandala, useApp, useDialog, useMediaQuery, EASE_OUT } from '../../shared';
import { EVENTS } from './data/events';
import { isUpcoming, useCountdown } from './eventDates';

const KEY = (id) => `ti-promo-dismissed:${id}`;

function wasDismissed(id) {
  try { return sessionStorage.getItem(KEY(id)) === '1'; } catch { return false; }
}
function remember(id) {
  try { sessionStorage.setItem(KEY(id), '1'); } catch { /* storage blocked */ }
}
// Older builds remembered a dismissal for days in localStorage; clear it so it
// can't keep hiding the popup.
function clearLegacy(id) {
  try { localStorage.removeItem(KEY(id)); } catch { /* storage blocked */ }
}

// How far down counts as "past the hero": 35% of the hero's height, at least 160px.
function heroThreshold() {
  const hero = document.getElementById('home');
  const h = hero ? hero.offsetHeight : window.innerHeight;
  return Math.max(160, h * 0.35);
}

// Only `transform` and `opacity` move, so the browser can animate them off the main thread.
const PANEL = {
  sheet: {
    initial: { transform: 'translateY(100%)' },
    animate: { transform: 'translateY(0%)', transition: { duration: 0.5, ease: EASE_OUT } },
    exit: { transform: 'translateY(100%)', transition: { duration: 0.28, ease: 'easeIn' } },
  },
  card: {
    initial: { opacity: 0, transform: 'translateY(28px) scale(0.97)' },
    animate: { opacity: 1, transform: 'translateY(0px) scale(1)', transition: { duration: 0.55, ease: EASE_OUT } },
    exit: { opacity: 0, transform: 'translateY(16px) scale(0.98)', transition: { duration: 0.22, ease: 'easeIn' } },
  },
};
const list = { hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.18 } } };
const item = {
  hidden: { opacity: 0, transform: 'translateY(12px)' },
  show: { opacity: 1, transform: 'translateY(0px)', transition: { duration: 0.45, ease: EASE_OUT } },
};

export default function EventPromo() {
  const { route, introDone, openDetail } = useApp();
  const event = EVENTS.find((e) => e.detail?.promo?.enabled && isUpcoming(e));
  const promo = event?.detail?.promo;
  const [show, setShow] = useState(false);
  const closeRef = useRef(null);
  const panelRef = useRef(null);
  const onHome = route.page === 'home';
  const phone = useMediaQuery('(max-width: 767px)');
  const cd = useCountdown(show ? event?.startISO : null);

  // Open once the visitor scrolls down past the hero; fall back to a timer for
  // visitors who stay on the hero without scrolling.
  useEffect(() => {
    if (!event) return undefined;
    clearLegacy(event.id);
    if (!onHome || !introDone || wasDismissed(event.id)) return undefined;
    let done = false;
    const open = () => { if (done || wasDismissed(event.id)) return; done = true; setShow(true); };
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (window.scrollY > heroThreshold()) open();
      });
    };
    // Start listening a moment after the intro, then check once in case the
    // visitor is already below the hero.
    const arm = setTimeout(() => { window.addEventListener('scroll', onScroll, { passive: true }); onScroll(); }, promo.armMs ?? 600);
    const fallback = promo.fallbackMs ? setTimeout(open, promo.fallbackMs) : 0;
    return () => {
      clearTimeout(arm);
      clearTimeout(fallback);
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, [event, promo, onHome, introDone]);

  // Never keep it open after leaving the home page.
  useEffect(() => { if (!onHome) setShow(false); }, [onHome]);

  const dismiss = useCallback(() => { if (event) remember(event.id); setShow(false); }, [event]);
  const explore = () => { remember(event.id); setShow(false); openDetail('events', event.id); };

  // Focus, Escape, focus trap and scroll lock while open.
  useDialog({ open: show, onClose: dismiss, panelRef, initialFocusRef: closeRef });

  if (!event) return null;
  const d = event.detail;
  const openTicket = d.tickets?.find((t) => t.status === 'available');
  const topics = d.topics || [];

  return createPortal(
    <AnimatePresence>
      {show && (
        <motion.div
          className="evpop-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.25 } }}
          onClick={(e) => { if (e.target === e.currentTarget) dismiss(); }}
        >
          <motion.div
            ref={panelRef}
            className="evpop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="evpop-title"
            aria-describedby="evpop-desc"
            {...PANEL[phone ? 'sheet' : 'card']}
          >
            <span className="evpop-handle" aria-hidden="true" />
            <button ref={closeRef} type="button" className="evpop-close" onClick={dismiss} aria-label="Close this invitation">
              <X size={18} aria-hidden="true" />
            </button>

            {/* Poster panel (left on laptops, top-left of the navy header on phones) */}
            <div className="evpop-media">
              <span className="evpop-grid" aria-hidden="true" />
              <span className="evpop-poster">
                <ImageWithFallback src={event.imagePath} alt={`${event.title} poster`} title={event.title} eager />
              </span>
              <p className="evpop-term" aria-hidden="true">
                <b>$</b> register --event {event.id.replace(/-\d{4}$/, '')}<br />
                {openTicket ? <><i>✓</i> {openTicket.name.toLowerCase()} · {openTicket.price} · open</> : <><i>✓</i> {event.date.toLowerCase()}</>}
                <span className="evpop-caret" />
              </p>
            </div>

            {/* Title block (top of the right column on laptops, navy header on phones) */}
            <div className="evpop-head">
              <span className="evpop-badge"><i aria-hidden="true" /> Registrations open</span>
              <span className="evpop-kicker">{d.organiser} · at MANIT</span>
              <h2 id="evpop-title">{d.heroTitle?.lead || event.title}{d.heroTitle?.em && <span>{d.heroTitle.em}</span>}</h2>
            </div>

            <motion.div className="evpop-body" initial="hidden" animate="show" variants={list}>
              <Mandala className="evpop-mandala" />
              <motion.p variants={item} className="evpop-tag" id="evpop-desc">{event.subtitle}</motion.p>
              {topics.length > 0 && (
                <motion.div variants={item} className="evpop-chips" aria-label="Topics">
                  {topics.slice(0, 4).map((t) => <span key={t.title}>{t.title}</span>)}
                  {topics.length > 4 && <span>+{topics.length - 4} more</span>}
                </motion.div>
              )}
              <motion.ul variants={item} className="evpop-facts">
                <li><Calendar size={16} aria-hidden="true" /><span>{event.dayLabel}</span></li>
                <li><Clock size={16} aria-hidden="true" /><span>{event.time}</span></li>
                <li><MapPin size={16} aria-hidden="true" /><span>{d.venueShort}</span></li>
              </motion.ul>
              {(cd || openTicket) && (
                <motion.div variants={item} className="evpop-row">
                  {cd && (
                    <div className="evpop-count" role="timer" aria-label={`${cd.days} days, ${cd.hours} hours and ${cd.minutes} minutes to go`}>
                      <div><b>{cd.days}</b><small>days</small></div>
                      <div><b>{cd.hours}</b><small>hours</small></div>
                      <div><b>{cd.minutes}</b><small>mins</small></div>
                    </div>
                  )}
                  {openTicket && (
                    <p className="evpop-price"><span>{openTicket.name}</span><b>{openTicket.price}</b><small>available now</small></p>
                  )}
                </motion.div>
              )}
              <motion.div variants={item} className="evpop-actions">
                <button type="button" className="evp-btn evp-btn--primary" onClick={explore}>
                  Explore &amp; register <ArrowRight size={16} aria-hidden="true" />
                </button>
                <button type="button" className="evp-btn evp-btn--ghost" onClick={dismiss}>Maybe later</button>
              </motion.div>
              <motion.p variants={item} className="evpop-note">Tickets are sold on KonfHub. See every detail on our event page first.</motion.p>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

// src/components/EventPromo.jsx – a one-time popup on the home page that invites
// visitors to an upcoming event (today: AWS Community Day Bhopal 2026).
// It appears a moment after the intro and hero have finished, only while the
// event is upcoming and its data has `detail.promo.enabled`. "Explore & register"
// opens our own event portal (#/events/<id>), which then links on to KonfHub.
// Closing it (✕, "Maybe later", Escape or the backdrop) hides it for
// `promo.cooldownDays` days on this browser.
import { useEffect, useRef, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Calendar, MapPin, Clock, X } from 'lucide-react';
import { EVENTS } from '../data/events';
import { isUpcoming } from '../utils/eventDates';
import ImageWithFallback from './ImageWithFallback';
import { Mandala } from './Ornaments';
import { useApp } from '../context';

const KEY = (id) => `ti-promo-dismissed:${id}`;

function wasDismissed(id, cooldownDays) {
  try {
    const at = Number(localStorage.getItem(KEY(id)));
    return at > 0 && Date.now() - at < cooldownDays * 86400000;
  } catch { return false; }
}
function remember(id) {
  try { localStorage.setItem(KEY(id), String(Date.now())); } catch { /* storage blocked */ }
}

function countdownTo(iso) {
  const ms = new Date(iso).getTime() - Date.now();
  if (!(ms > 0)) return null;
  const m = Math.floor(ms / 60000);
  return { days: Math.floor(m / 1440), hours: Math.floor((m % 1440) / 60), minutes: m % 60 };
}

export default function EventPromo() {
  const { route, introDone, openDetail } = useApp();
  const event = EVENTS.find((e) => e.detail?.promo?.enabled && isUpcoming(e));
  const promo = event?.detail?.promo;
  const [show, setShow] = useState(false);
  const closeRef = useRef(null);
  const panelRef = useRef(null);
  const onHome = route.page === 'home';

  // Wait for the intro and hero, then a short pause, before inviting.
  useEffect(() => {
    if (!event || !onHome || !introDone || wasDismissed(event.id, promo.cooldownDays ?? 3)) return undefined;
    const id = setTimeout(() => setShow(true), promo.delayMs ?? 1800);
    return () => clearTimeout(id);
  }, [event, promo, onHome, introDone]);

  // Never keep it open after leaving the home page.
  useEffect(() => { if (!onHome) setShow(false); }, [onHome]);

  const dismiss = useCallback(() => { if (event) remember(event.id); setShow(false); }, [event]);
  const explore = () => { remember(event.id); setShow(false); openDetail('events', event.id); };

  // Focus, Escape, focus trap and scroll lock while open.
  useEffect(() => {
    if (!show) return undefined;
    const prev = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 50);
    const onKey = (e) => {
      if (e.key === 'Escape') { dismiss(); return; }
      if (e.key !== 'Tab' || !panelRef.current) return;
      const f = panelRef.current.querySelectorAll('button, [href]');
      if (!f.length) return;
      const first = f[0]; const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      if (prev && typeof prev.focus === 'function' && document.contains(prev)) prev.focus({ preventScroll: true });
    };
  }, [show, dismiss]);

  if (!event) return null;
  const d = event.detail;
  const cd = show ? countdownTo(event.startISO) : null;
  const openTicket = d.tickets?.find((t) => t.status === 'available');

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
            initial={{ opacity: 0, y: 60, scale: 0.9, rotateX: 12 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0, transition: { type: 'spring', bounce: 0.3, duration: 0.8 } }}
            exit={{ opacity: 0, y: 40, scale: 0.95, transition: { duration: 0.22, ease: 'easeIn' } }}
            style={{ transformPerspective: 900 }}
          >
            <button ref={closeRef} type="button" className="evpop-close" onClick={dismiss} aria-label="Close this invitation">
              <X size={18} aria-hidden="true" />
            </button>

            <div className="evpop-media">
              <span className="evpop-grid" aria-hidden="true" />
              <motion.span
                className="evpop-poster"
                initial={{ opacity: 0, y: 30, rotate: -8 }}
                animate={{ opacity: 1, y: 0, rotate: -2, transition: { type: 'spring', bounce: 0.35, duration: 0.9, delay: 0.15 } }}
              >
                <ImageWithFallback src={event.imagePath} alt={`${event.title} poster`} title={event.title} />
              </motion.span>
              <p className="evpop-term" aria-hidden="true">
                <b>$</b> register --event {event.id.replace(/-\d{4}$/, '')}<br />
                {openTicket ? <><i>✓</i> {openTicket.name.toLowerCase()} · {openTicket.price} · open</> : <><i>✓</i> {event.date.toLowerCase()}</>}
                <span className="evpop-caret" />
              </p>
            </div>

            <motion.div
              className="evpop-body"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.25 } } }}
            >
              <Mandala className="evpop-mandala" />
              {[
                <span key="b" className="evpop-badge"><i aria-hidden="true" /> Registrations open</span>,
                <span key="k" className="evpop-kicker">{d.organiser} · at MANIT</span>,
                <h2 key="h" id="evpop-title">{d.heroTitle?.lead || event.title}{d.heroTitle?.em && <span>{d.heroTitle.em}</span>}</h2>,
                <p key="t" className="evpop-tag" id="evpop-desc">{event.subtitle}</p>,
                d.topics?.length > 0 && (
                  <div key="tp" className="evpop-chips" aria-label="Topics">
                    {d.topics.slice(0, 4).map((t) => <span key={t.title}>{t.title}</span>)}
                    {d.topics.length > 4 && <span>+{d.topics.length - 4} more</span>}
                  </div>
                ),
                <div key="f" className="evpop-facts">
                  <span><Calendar size={15} aria-hidden="true" />{event.dayLabel}</span>
                  <span><Clock size={15} aria-hidden="true" />{event.time}</span>
                  <span><MapPin size={15} aria-hidden="true" />{d.venueShort}</span>
                </div>,
                cd && (
                  <div key="c" className="evpop-count" role="timer" aria-label={`${cd.days} days, ${cd.hours} hours and ${cd.minutes} minutes to go`}>
                    <div><b>{cd.days}</b><small>days</small></div>
                    <div><b>{cd.hours}</b><small>hours</small></div>
                    <div><b>{cd.minutes}</b><small>mins</small></div>
                  </div>
                ),
                openTicket && <p key="p" className="evpop-price">{openTicket.name} passes at <b>{openTicket.price}</b>, available now.</p>,
                <div key="a" className="evpop-actions">
                  <button type="button" className="evp-btn evp-btn--primary" onClick={explore}>
                    Explore &amp; register <ArrowRight size={16} aria-hidden="true" />
                  </button>
                  <button type="button" className="evp-btn evp-btn--ghost" onClick={dismiss}>Maybe later</button>
                </div>,
                <p key="n" className="evpop-note">Tickets are sold on KonfHub. See every detail on our event page first.</p>,
              ].filter(Boolean).map((node) => (
                <motion.div key={node.key} variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } } }}>
                  {node}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

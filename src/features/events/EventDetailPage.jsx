// src/features/events/EventDetailPage.jsx – the "event portal": the full page for an event
// that has a `detail` object in its data (today: AWS Community Day Bhopal 2026),
// shown at #/events/<id> inside the normal site navbar and footer. It uses the
// Think India look (parchment, terracotta, saffron, Oswald headings, mandala and
// toran ornaments) with a few tech-conference touches; every word, date, price
// and link comes from the event data file.
import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, Backpack, Briefcase, CalendarPlus, Check, ChevronRight, Clock, CodeXml,
  Coffee, Copy, Cpu, Download, ExternalLink, Gift, GlassWater, Handshake, HandHeart, IdCard, MapPin,
  Megaphone, Mic, Network, Rocket, Share2, Shirt, ShieldCheck, Sparkles, Sticker, Ticket, Users, Calendar,
} from 'lucide-react';
import { Reveal, Stagger, StaggerItem, EASE_OUT, ImageWithFallback, Mandala, Toran, getAssetUrl, useApp, useCopy } from '../../shared';
import { isUpcoming, useCountdown } from './eventDates';

const ICONS = { Backpack, Briefcase, CodeXml, Coffee, Cpu, Gift, GlassWater, IdCard, Network, Rocket, Shirt, ShieldCheck, Sticker };
const Icon = ({ name, ...rest }) => {
  const C = ICONS[name] || Sparkles;
  return <C aria-hidden="true" {...rest} />;
};

const STATUS = {
  'sold-out': { label: 'Sold out', className: 'evp-st--soldout' },
  available: { label: 'Available now', className: 'evp-st--open' },
  'coming-soon': { label: 'Coming soon', className: 'evp-st--soon' },
  closed: { label: 'Registrations closed', className: 'evp-st--soldout' },
};

// The page's own sections, for the sticky in-page menu.
const SECTIONS = [
  { id: 'evp-sec-about', label: 'About' },
  { id: 'evp-sec-speakers', label: 'Speakers' },
  { id: 'evp-sec-venue', label: 'Venue' },
  { id: 'evp-sec-swag', label: 'Swag' },
  { id: 'tickets', label: 'Tickets' },
  { id: 'evp-sec-community', label: 'Get involved' },
];

const SECTION_IDS = SECTIONS.map((x) => x.id);

const scrollToId = (id) => (e) => {
  e?.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

/** The id of the section currently under the middle of the screen. */
function useSectionSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const rise = (delay) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE_OUT },
});

const initials = (name) => name.split(/\s+/).filter(Boolean).map((p) => p[0]).slice(0, 2).join('').toUpperCase();

/** "Balvinder Singh Saluja" → ["Balvinder Singh", "Saluja"] for the two-tone name. */
function splitName(name) {
  const parts = name.trim().split(/\s+/);
  if (parts.length < 2) return [name, ''];
  return [parts.slice(0, -1).join(' '), parts[parts.length - 1]];
}

/** All-day calendar entry (the organisers have not published an end time). */
function calendarLinks(event) {
  const d = event.detail;
  const day = (event.startISO || '').slice(0, 10).replace(/-/g, '');
  if (!day) return {};
  const next = new Date(`${event.startISO.slice(0, 10)}T00:00:00Z`);
  next.setUTCDate(next.getUTCDate() + 1);
  const end = next.toISOString().slice(0, 10).replace(/-/g, '');
  const details = `${event.subtitle}. ${event.time}. Register: ${d.links?.register || d.links?.eventSite || ''}`;
  const google = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&dates=${day}/${end}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(d.venueFull || event.venue)}`;
  const esc = (s) => String(s).replace(/([,;\\])/g, '\\$1');
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Think India MANIT//Events//EN', 'BEGIN:VEVENT',
    `UID:${event.id}@thinkindia-manit`, `DTSTART;VALUE=DATE:${day}`, `DTEND;VALUE=DATE:${end}`,
    `SUMMARY:${esc(event.title)}`, `DESCRIPTION:${esc(details)}`, `LOCATION:${esc(d.venueFull || event.venue)}`,
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
  return { google, ics: `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}` };
}

function useEventSeo(event) {
  useEffect(() => {
    const d = event.detail;
    const prevTitle = document.title;
    const title = `${event.title} | Think India MANIT`;
    const desc = `${event.subtitle}. ${event.dayLabel || event.date}, ${event.time} at ${d.venueShort || event.venue}. ${event.summary || ''}`.trim();
    const url = window.location.href;
    const image = new URL(getAssetUrl(event.imagePath) || '/think-india-logo.jpg', window.location.origin).href;

    const touched = [];
    const setMeta = (attr, key, content) => {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`);
      const created = !el;
      if (created) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
      touched.push({ el, created, prev: el.getAttribute('content') });
      el.setAttribute('content', content);
    };

    document.title = title;
    setMeta('name', 'description', desc);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', image);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', desc);

    const offers = (d.tickets || []).map((t) => ({
      '@type': 'Offer',
      name: t.name,
      price: t.price.replace(/[^\d.]/g, ''),
      priceCurrency: 'INR',
      availability: t.status === 'available' ? 'https://schema.org/InStock'
        : t.status === 'sold-out' ? 'https://schema.org/SoldOut' : 'https://schema.org/PreOrder',
      ...(d.links?.register ? { url: d.links.register } : {}),
    }));
    const ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.dataset.eventSeo = event.id;
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Event',
      name: event.title,
      description: (d.description || []).join(' '),
      startDate: event.startISO,
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      image: [image],
      location: {
        '@type': 'Place',
        name: d.venueShort || event.venue,
        address: { '@type': 'PostalAddress', streetAddress: 'Maulana Azad National Institute of Technology', addressLocality: 'Bhopal', addressRegion: 'Madhya Pradesh', addressCountry: 'IN' },
      },
      organizer: { '@type': 'Organization', name: d.organiser, ...(d.links?.eventSite ? { url: d.links.eventSite } : {}) },
      performer: (d.speakers || []).map((s) => ({ '@type': 'Person', name: s.name })),
      offers,
    });
    document.head.appendChild(ld);

    return () => {
      document.title = prevTitle;
      touched.reverse().forEach(({ el, created, prev }) => {
        if (created) el.remove(); else if (prev != null) el.setAttribute('content', prev);
      });
      ld.remove();
    };
  }, [event]);
}

function ExtLink({ href, children, className = 'evp-link' }) {
  if (!href) return null;
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children} <ExternalLink size={14} aria-hidden="true" />
    </a>
  );
}

function Head({ kicker, id, children, desc }) {
  return (
    <Reveal className="evp-head">
      {kicker && <span className="evp-kicker">{kicker}</span>}
      <h2 id={id}>{children}</h2>
      {desc && <p>{desc}</p>}
    </Reveal>
  );
}

/** An original line drawing of Bhopal by the lake: minarets and domes, campus
 *  blocks, boats, a chakra sun, and their reflection in the water. */
function Skyline() {
  return (
    <svg className="evp-skyline" viewBox="0 0 1600 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="evp-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="evp-reflect"><rect x="0" y="250" width="1600" height="110" fill="url(#evp-fade)" /></mask>
      </defs>
      <g className="evp-stars">
        <path d="M120 60h14M127 53v14" /><path d="M430 34h10M435 29v10" /><path d="M760 70h12M766 64v12" />
        <path d="M1080 40h14M1087 33v14" /><path d="M1360 76h10M1365 71v10" /><path d="M1520 30h12M1526 24v12" />
      </g>
      {/* chakra sun on the horizon */}
      <g className="evp-sun" transform="translate(300 150)">
        <circle r="62" /><circle r="44" className="evp-sun-in" />
        {Array.from({ length: 24 }, (_, i) => {
          const a = (i * Math.PI) / 12;
          return <line key={i} x1={Math.cos(a) * 8} y1={Math.sin(a) * 8} x2={Math.cos(a) * 42} y2={Math.sin(a) * 42} />;
        })}
      </g>
      <g className="evp-city">
        {/* campus blocks, left */}
        <path d="M40 250V196h70v54M58 214h12M82 214h12M58 232h12M82 232h12" />
        <path d="M130 250V170h46v80M142 188h22M142 206h22M142 224h22" />
        {/* great mosque: two tall minarets + three domes */}
        <path d="M520 250V112M548 250V112M512 112h44M516 98h36M534 70v28M528 80h12" />
        <path d="M1000 250V112M1028 250V112M992 112h44M996 98h36M1014 70v28M1008 80h12" />
        <path d="M560 250V196h428v54" />
        <path d="M600 196c0-40 30-62 60-62s60 22 60 62M660 134v-18" />
        <path d="M712 196c0-56 28-86 62-86s62 30 62 86M774 110V86M768 92h12" />
        <path d="M830 196c0-40 30-62 60-62s60 22 60 62M890 134v-18" />
        <path d="M590 250v-30h20v30M680 250v-34h28v34M840 250v-34h28v34M940 250v-30h20v30M760 250v-40h28v40" />
        {/* towers, right */}
        <path d="M1120 250V150l40-22v122M1132 172h16M1132 196h16M1132 220h16" />
        <path d="M1190 250V126h70v124M1206 150h38M1206 176h38M1206 202h38M1206 228h38" />
        <path d="M1290 250l40-74 40 74M1320 250l46-92 46 92" />
        <path d="M1440 250V184h44v-34h52v100M1452 204h20M1500 172h20M1500 200h20M1500 228h20" />
      </g>
      <g className="evp-win">
        <rect x="1137" y="182" width="8" height="8" /><rect x="1212" y="160" width="8" height="8" /><rect x="1230" y="186" width="8" height="8" />
        <rect x="1505" y="182" width="8" height="8" /><rect x="64" y="220" width="8" height="8" /><rect x="148" y="194" width="8" height="8" />
      </g>
      <path className="evp-shore" d="M0 250H1600" />
      {/* boats */}
      <g className="evp-boat"><path d="M380 276h70l-10 10h-50z" /><path d="M412 276v-30l20 22h-20" /></g>
      <g className="evp-boat evp-boat--2"><path d="M1240 292h56l-8 8h-40z" /><path d="M1266 292v-24l16 18h-16" /></g>
      <g className="evp-ripples"><path d="M240 300h80M260 314h40M900 296h120M930 312h60M1400 306h90" /></g>
      {/* reflection */}
      <g mask="url(#evp-reflect)" className="evp-reflection">
        <g transform="translate(0 500) scale(1 -1)">
          <path d="M520 250V112M548 250V112M1000 250V112M1028 250V112M560 250V196h428v54M712 196c0-56 28-86 62-86s62 30 62 86M600 196c0-40 30-62 60-62s60 22 60 62M830 196c0-40 30-62 60-62s60 22 60 62M1190 250V126h70v124M1120 250V150l40-22v122M130 250V170h46v80M1440 250V184h44v-34h52v100" />
        </g>
      </g>
    </svg>
  );
}

/** Opens the phone's share sheet where there is one; otherwise copies the link. */
function ShareButton({ event }) {
  const [copied, copy] = useCopy(() => window.location.href);
  const canShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';
  const share = async () => {
    if (!canShare) { copy(); return; }
    try { await navigator.share({ title: event.title, text: `${event.subtitle} · ${event.dayLabel}`, url: window.location.href }); }
    catch { /* the visitor closed the share sheet */ }
  };
  return (
    <button type="button" className="evp-btn evp-btn--ghost evp-btn--sm" onClick={share} aria-live="polite">
      {copied ? <Check size={15} aria-hidden="true" /> : canShare ? <Share2 size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
      {copied ? 'Link copied' : canShare ? 'Share' : 'Copy event link'}
    </button>
  );
}

/** A slim bar with the countdown and Register, shown once the hero has scrolled
 *  away and hidden again over the tickets and the closing banner. */
function RegisterBar({ registerUrl, countdown, ticket }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const seen = new Map();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => seen.set(en.target, en.isIntersecting));
      setOn(![...seen.values()].some(Boolean));
    });
    document.querySelectorAll('.evp-hero, #tickets, .evp-final').forEach((el) => { seen.set(el, true); io.observe(el); });
    return () => io.disconnect();
  }, []);
  return createPortal(
    <AnimatePresence>
      {on && (
        <motion.div
          className="evp-bar"
          role="region"
          aria-label="Register"
          initial={{ opacity: 0, transform: 'translateY(110%)' }}
          animate={{ opacity: 1, transform: 'translateY(0%)' }}
          exit={{ opacity: 0, transform: 'translateY(110%)' }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
        >
          <div className="evp-bar-info">
            {countdown ? (
              <span className="evp-bar-count">
                <b>{countdown.days}</b>d <b>{countdown.hours}</b>h <b>{countdown.minutes}</b>m <small>to go</small>
              </span>
            ) : <span className="evp-bar-count"><b>Today</b></span>}
            {ticket && <span className="evp-bar-price">{ticket.name} · <b>{ticket.price}</b></span>}
          </div>
          <a className="evp-btn evp-btn--primary evp-btn--sm" href={registerUrl} target="_blank" rel="noopener noreferrer" aria-label="Register on KonfHub (opens in a new tab)">
            Register <ArrowRight size={15} aria-hidden="true" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export default function EventDetailPage({ event }) {
  const { navigate, closeDetail } = useApp();
  const d = event.detail;
  const links = d.links || {};
  const open = isUpcoming(event);
  const registerUrl = open ? links.register : '';
  const countdown = useCountdown(event.startISO);
  const cal = useMemo(() => calendarLinks(event), [event]);
  const [swagIndex, setSwagIndex] = useState(0);
  const activeSection = useSectionSpy(SECTION_IDS);

  useEventSeo(event);
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, []);

  const back = () => closeDetail('events');
  const scrollTo = scrollToId;
  const mapSrc = links.mapEmbedQuery ? `https://www.google.com/maps?q=${encodeURIComponent(links.mapEmbedQuery)}&output=embed` : '';
  const swag = d.merch[swagIndex] || d.merch[0];
  const regular = d.tickets.filter((t) => !t.wide);
  const wide = d.tickets.filter((t) => t.wide);
  const openTicket = d.tickets.find((t) => t.status === 'available');

  return (
    <div className="evp">
      {/* ── Hero ── */}
      <header className="evp-hero">
        <span className="evp-tri" aria-hidden="true" />
        <Mandala className="evp-mandala" />
        <div className="evp-inner">
          <motion.nav className="evp-crumbs" aria-label="Breadcrumb" {...rise(0.05)}>
            <a href="#/" onClick={(e) => { e.preventDefault(); navigate('home'); }}>Home</a>
            <ChevronRight size={13} aria-hidden="true" />
            <a href="#/events" onClick={(e) => { e.preventDefault(); back(); }}>Events</a>
            <ChevronRight size={13} aria-hidden="true" />
            <span aria-current="page">{event.title}</span>
          </motion.nav>

          <motion.p className="evp-eyebrow" {...rise(0.15)}>{event.dayLabel} · {event.venue}</motion.p>
          <motion.h1 className="evp-title" {...rise(0.25)}>
            <span>{d.heroTitle?.lead || event.title}</span>
            {d.heroTitle?.em && <span className="evp-accent">{d.heroTitle.em}</span>}
          </motion.h1>

          <motion.div className="evp-hero-row" {...rise(0.4)}>
            <div className="evp-hero-copy">
              <h2 className="evp-tagline">{event.subtitle}</h2>
              <p>{event.summary}</p>
              {countdown && (
                <div className="evp-countdown" role="timer" aria-label={`Starts in ${countdown.days} days, ${countdown.hours} hours and ${countdown.minutes} minutes`}>
                  <span className="evp-kicker">Starts in</span>
                  <div>
                    <b>{countdown.days}</b><small>days</small>
                    <b>{countdown.hours}</b><small>hours</small>
                    <b>{countdown.minutes}</b><small>mins</small>
                  </div>
                </div>
              )}
            </div>
            <div className="evp-hero-actions">
              {registerUrl ? (
                <a className="evp-btn evp-btn--primary" href={registerUrl} target="_blank" rel="noopener noreferrer" aria-label="Register on KonfHub (opens in a new tab)">
                  Register on KonfHub <ArrowRight size={16} aria-hidden="true" />
                </a>
              ) : open ? <span className="evp-note">Registration link coming soon</span> : (
                <span className="evp-note">This event took place on {event.dayLabel}. Thank you to everyone who joined us.</span>
              )}
              <a className="evp-btn evp-btn--ghost" href="#tickets" onClick={scrollTo('tickets')}><Ticket size={16} aria-hidden="true" /> View tickets</a>
              {d.discount && registerUrl && (
                <a className="evp-hero-discount" href="#tickets" onClick={scrollTo('tickets')}>
                  <Ticket size={14} aria-hidden="true" />
                  <span>Use code <b>{d.discount.code}</b> · {d.discount.amount} on any available seat</span>
                </a>
              )}
              <div className="evp-hero-mini">
                {cal.google && (
                  <a className="evp-btn evp-btn--ghost evp-btn--sm" href={cal.google} target="_blank" rel="noopener noreferrer"><CalendarPlus size={15} aria-hidden="true" /> Google Calendar</a>
                )}
                {cal.ics && (
                  <a className="evp-btn evp-btn--ghost evp-btn--sm" href={cal.ics} download={`${event.id}.ics`}><Download size={15} aria-hidden="true" /> .ics</a>
                )}
                <ShareButton event={event} />
              </div>
            </div>
          </motion.div>
        </div>
        <Skyline />
        <div className="evp-inner"><Toran className="evp-toran" count={25} width={1200} /></div>
      </header>

      {/* ── In-page menu ── */}
      <nav className="evp-subnav" aria-label="On this page">
        <div className="evp-subnav-inner">
          {SECTIONS.map((x) => (
            <a key={x.id} href={`#${x.id}`} onClick={scrollToId(x.id)} className={activeSection === x.id ? 'is-active' : ''} aria-current={activeSection === x.id ? 'true' : undefined}>
              {x.label}
            </a>
          ))}
          {registerUrl && (
            <a className="evp-subnav-cta" href={registerUrl} target="_blank" rel="noopener noreferrer">Register <ArrowRight size={14} aria-hidden="true" /></a>
          )}
        </div>
      </nav>

      <div className="evp-inner">
        {/* ── Facts strip ── */}
        <Stagger as="dl" className="evp-facts" stagger={0.08}>
          <StaggerItem><dt><Calendar size={14} aria-hidden="true" /> Date</dt><dd>{event.dayLabel}</dd></StaggerItem>
          <StaggerItem><dt><Clock size={14} aria-hidden="true" /> Time</dt><dd>{event.time}</dd></StaggerItem>
          <StaggerItem><dt><MapPin size={14} aria-hidden="true" /> Venue</dt><dd>{event.venue}</dd></StaggerItem>
          <StaggerItem><dt><Users size={14} aria-hidden="true" /> Organiser</dt><dd>{d.organiser}</dd></StaggerItem>
        </Stagger>

        {/* ── About ── */}
        <section className="evp-sec evp-split" id="evp-sec-about" aria-labelledby="evp-about">
          <Head id="evp-about" kicker="The conference">About the <span className="evp-accent">day</span></Head>
          <div>
            <Reveal className="evp-lead">{d.description.map((p) => <p key={p}>{p}</p>)}</Reveal>
            <Stagger className="evp-topics" stagger={0.06}>
              {d.topics.map((t) => (
                <StaggerItem key={t.title} as="article" className="evp-topic">
                  <span className="evp-topic-ic"><Icon name={t.icon} size={20} /></span>
                  <div><h3>{t.title}</h3><p>{t.text}</p></div>
                </StaggerItem>
              ))}
            </Stagger>
            <div className="evp-lists">
              <Reveal>
                <h3>Who should attend</h3>
                <ul>{d.audience.map((a) => <li key={a}>{a}</li>)}</ul>
              </Reveal>
              <Reveal delay={0.1}>
                <h3>What you will take away</h3>
                <ul>{d.learn.map((a) => <li key={a}>{a}</li>)}</ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── Speakers ── */}
        <section className="evp-sec" id="evp-sec-speakers" aria-labelledby="evp-speakers">
          <Head id="evp-speakers" kicker="The line-up" desc="Architects, engineers and advocates from the AWS community, on one stage.">
            <span className="evp-accent">Speakers</span>
          </Head>
          <Stagger className="evp-speakers" stagger={0.07}>
            {d.speakers.map((s) => {
              const photo = s.photo ? getAssetUrl(s.photo) : null;
              const [first, last] = splitName(s.name);
              return (
                <StaggerItem key={s.name} as="article" className={`evp-speaker${s.keynote ? ' is-keynote' : ''}${photo ? ' has-photo' : ''}`}>
                  <span className="evp-speaker-word" aria-hidden="true">{s.keynote ? 'KEYNOTE' : 'SPEAKER'}</span>
                  {photo ? (
                    <span className="evp-portrait">
                      <span className="evp-portrait-halo" aria-hidden="true" />
                      <img src={photo} alt={`${s.name}, ${s.role}`} loading="lazy" decoding="async" width="384" height="326" />
                    </span>
                  ) : (
                    <span className="evp-avatar"><span aria-hidden="true">{initials(s.name)}</span></span>
                  )}
                  <h3>{first} <span className="evp-accent">{last}</span></h3>
                  {s.keynote && <span className="sr-only">Keynote speaker. </span>}
                  <p>{s.role}</p>
                </StaggerItem>
              );
            })}
          </Stagger>
        </section>

        {/* ── Call for speakers ── */}
        {links.callForSpeakers && (
          <Reveal className="evp-cfs">
            <span className="evp-ghost" aria-hidden="true">SPEAK</span>
            <h2>Call for <span className="evp-accent">Speakers</span></h2>
            <p>Have something to share about building with AI on AWS? Send the organisers your talk proposal.</p>
            <ExtLink href={links.callForSpeakers} className="evp-btn evp-btn--primary">Submit a proposal</ExtLink>
          </Reveal>
        )}

        {/* ── Venue + on the day ── */}
        <section className="evp-sec evp-venue" id="evp-sec-venue" aria-labelledby="evp-venue">
          <Head id="evp-venue" kicker="Where">Venue</Head>
          <Reveal className="evp-venue-card">
            <MapPin size={22} aria-hidden="true" />
            <h3>{d.venueShort}</h3>
            <p>{d.venueFull}</p>
            <ExtLink href={links.map} className="evp-btn evp-btn--ghost evp-btn--sm">Open in Google Maps</ExtLink>
          </Reveal>
          <Reveal className="evp-day" delay={0.1}>
            <h3>On the day</h3>
            <ol>
              {d.schedule.map((s) => <li key={s.time}><span>{s.time}</span>{s.title}</li>)}
            </ol>
            {d.scheduleNote && <p className="evp-fine">{d.scheduleNote}</p>}
          </Reveal>
          {mapSrc && (
            <Reveal className="evp-map">
              <iframe title={`Map of ${d.venueShort}`} src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </Reveal>
          )}
        </section>

        {/* ── Swag ── */}
        <section className="evp-sec" id="evp-sec-swag" aria-labelledby="evp-swag">
          <Head id="evp-swag" kicker="Take-home" desc={d.merchNote}>Event <span className="evp-accent">swag</span></Head>
          {d.swagImage && (
            <Reveal as="figure" className="evp-swag-banner">
              <span className="evp-swag-banner-print">
                <ImageWithFallback src={d.swagImage} alt="AWS Community Day Bhopal 2026 swag: laptop bag, T-shirt, ID card, stickers, mug, water bottle and gift box" title="Event swag" />
              </span>
              {d.swagImageNote && <figcaption>{d.swagImageNote}</figcaption>}
            </Reveal>
          )}
          <Reveal className="evp-swag">
            <div className="evp-swag-stage" aria-live="polite">
              <motion.span key={swag.name} className={`evp-swag-hero${swag.included ? ' is-included' : ''}`} initial={{ scale: 0.92, opacity: 0, rotate: -3 }} animate={{ scale: 1, opacity: 1, rotate: -1.5 }} transition={{ type: 'spring', bounce: 0.3, duration: 0.7 }}>
                {swag.image
                  ? <ImageWithFallback src={swag.image} alt={swag.name} title={swag.name} />
                  : <Icon name={swag.icon} size={84} strokeWidth={1.25} />}
              </motion.span>
              <div className="evp-swag-caption">
                <span className={`evp-st ${swag.included ? 'evp-st--open' : 'evp-st--soon'}`}>{swag.included ? 'Included · all verified attendees' : 'Eligibility based'}</span>
                <h3>{swag.name}</h3>
                <p>{swag.text || (swag.included ? 'Included for every verified attendee.' : 'Through activities, rewards or selection, while stocks last.')}</p>
              </div>
            </div>
            <ul className="evp-swag-grid">
              {d.merch.map((m, i) => (
                <li key={m.name}>
                  <button type="button" className={`evp-swag-item${i === swagIndex ? ' is-active' : ''}`} aria-pressed={i === swagIndex} onClick={() => setSwagIndex(i)}>
                    <span className="evp-swag-thumb">
                      {m.image ? <ImageWithFallback src={m.image} alt="" title={m.name} /> : <Icon name={m.icon} size={18} />}
                    </span>
                    <span><b>{m.name}</b><small>{m.included ? 'Included' : 'Eligibility based'}</small></span>
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      </div>

      {/* ── Marquee ── */}
      {d.marquee?.length > 0 && (
        <div className="evp-marquee" aria-hidden="true">
          {[0, 1].map((row) => (
            <div key={row} className={`evp-marquee-row${row ? ' is-reverse' : ''}`}>
              {[...d.marquee, ...d.marquee, ...d.marquee].map((w, i) => <span key={i} className={i % 3 === 1 ? 'is-accent' : ''}><Sparkles size={12} /> {w}</span>)}
            </div>
          ))}
        </div>
      )}

      <div className="evp-inner">
        {/* ── Tickets ── */}
        <section className="evp-sec evp-anchor" id="tickets" aria-labelledby="evp-tickets">
          <Head id="evp-tickets" kicker="Passes" desc="Registration and payment are completed on KonfHub.">Tickets</Head>
          {d.discount && registerUrl && <DiscountBanner discount={d.discount} />}
          <Stagger className="evp-tickets" stagger={0.08}>
            {regular.map((t) => <TicketCard key={t.name} t={t} registerUrl={registerUrl} closed={!open} />)}
          </Stagger>
          {wide.map((t) => <Reveal key={t.name}><TicketCard t={t} registerUrl={registerUrl} closed={!open} wide /></Reveal>)}
        </section>

        {/* ── Community ── */}
        <section className="evp-sec" id="evp-sec-community" aria-labelledby="evp-community">
          <Head id="evp-community" kicker="Get involved">Community &amp; <span className="evp-accent">partners</span></Head>
          <Stagger className="evp-community" stagger={0.06}>
            <CommunityCard icon={Handshake} title="Sponsors & partners" names={d.sponsors} empty="Sponsors will be listed here once they are confirmed." link={links.sponsor} linkLabel="Become a sponsor" />
            <CommunityCard icon={Users} title="Community partners" names={d.communityPartners} empty="Community partners will be listed here once they are confirmed." link={links.communityPartner} linkLabel="Partner with us" />
            <CommunityCard icon={HandHeart} title="Volunteers" text="Help the organisers run the day and be part of the crew behind the event." link={links.volunteer} linkLabel="Volunteer" />
            <CommunityCard icon={Megaphone} title="Community Creator Ambassadors" text="Creators who help spread the word about the event in their communities." link={links.ambassadorTerms} linkLabel="Ambassador terms" />
            <CommunityCard icon={Mic} title="Call for Speakers" text="Submit a talk on AI, agents or building on AWS." link={links.callForSpeakers} linkLabel="Submit a talk" />
          </Stagger>
        </section>

        {/* ── Closing ── */}
        <Reveal className="evp-final">
          <span className="evp-tri evp-tri--short" aria-hidden="true" />
          <h2>{d.closing ? <>{d.closing.lead} <span className="evp-accent">{d.closing.em}</span></> : event.title}</h2>
          <p>{event.dayLabel} · {event.time} · {d.venueShort}</p>
          <div className="evp-final-actions">
            {registerUrl && (
              <a className="evp-btn evp-btn--primary" href={registerUrl} target="_blank" rel="noopener noreferrer" aria-label="Register on KonfHub (opens in a new tab)">
                <Ticket size={16} aria-hidden="true" /> Register on KonfHub
              </a>
            )}
            <ExtLink href={links.eventSite} className="evp-btn evp-btn--ghost">Official event site</ExtLink>
          </div>
        </Reveal>

        {registerUrl && <RegisterBar registerUrl={registerUrl} countdown={countdown} ticket={openTicket} />}

        <div className="evp-end">
          <button type="button" className="evp-btn evp-btn--ghost" onClick={back}><ArrowLeft size={16} aria-hidden="true" /> All Think India events</button>
        </div>
      </div>
    </div>
  );
}

function TicketCard({ t, registerUrl, closed = false, wide = false }) {
  const st = closed ? STATUS.closed : STATUS[t.status] || STATUS['coming-soon'];
  const canBuy = t.status === 'available' && registerUrl;
  return (
    <StaggerItem as="article" className={`evp-ticket${t.highlight ? ' is-hl' : ''}${wide ? ' is-wide' : ''}${t.status === 'sold-out' ? ' is-soldout' : ''}`}>
      <div className="evp-ticket-top">
        {t.flag && <span className="evp-kicker">{t.flag}</span>}
        <h3>{t.name}</h3>
        <p className="evp-price">{t.price}</p>
        <span className={`evp-st ${st.className}`}>{st.label}</span>
        {t.offer && <p className="evp-offer">{t.offer}</p>}
        {t.note && <p className="evp-fine">{t.note}</p>}
      </div>
      <ul className="evp-perks">{t.perks.map((p) => <li key={p}>{p}</li>)}</ul>
      {canBuy && (
        <a className="evp-btn evp-btn--primary" href={registerUrl} target="_blank" rel="noopener noreferrer" aria-label={`Register for ${t.name} on KonfHub (opens in a new tab)`}>
          Register – {t.name} <ArrowRight size={16} aria-hidden="true" />
        </a>
      )}
    </StaggerItem>
  );
}

function CommunityCard({ icon: IconC, title, names, empty, text, link, linkLabel }) {
  return (
    <StaggerItem as="article" className="evp-comm">
      <IconC size={20} aria-hidden="true" />
      <h3>{title}</h3>
      {names ? (
        names.length > 0
          ? <ul>{names.map((n) => <li key={n.name}>{n.url ? <a href={n.url} target="_blank" rel="noopener noreferrer">{n.name}</a> : n.name}</li>)}</ul>
          : <p>{empty}</p>
      ) : <p>{text}</p>}
      <ExtLink href={link}>{linkLabel}</ExtLink>
    </StaggerItem>
  );
}

function DiscountBanner({ discount }) {
  const [copied, copy] = useCopy(() => discount.code);
  return (
    <Reveal className="evp-discount" role="region" aria-label={discount.label}>
      <div className="evp-discount-copy">
        <span className="evp-kicker">{discount.label}</span>
        <h3>{discount.amount} on any available seat purchase</h3>
        <p>{discount.text}</p>
      </div>
      <div className="evp-discount-code-wrap">
        <span className="evp-discount-code" aria-label={`Discount code ${discount.code}`}>{discount.code}</span>
        <button type="button" className="evp-btn evp-btn--primary evp-btn--sm" onClick={copy} aria-live="polite">
          {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
          {copied ? 'Copied' : 'Copy code'}
        </button>
      </div>
    </Reveal>
  );
}

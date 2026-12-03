// src/components/EventCard.jsx – one event, shared by the home page and the All Events page.
// Posters are small originals, so they are shown as prints on a parchment matte
// (never stretched), with a soft blurred copy filling the frame behind them.
// variant: 'feature' (large, two columns) | 'default'
// Events with a `detail` object (own detail page) also show their venue, a short
// summary and, while registration is open, a Register button.
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Ticket } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';
import { getAssetUrl } from '../utils/assets';
import { isUpcoming } from '../utils/eventDates';

export default function EventCard({ event, onOpen, variant = 'default', bulletCount = 0, motionProps = {} }) {
  const open = () => onOpen(event);
  const poster = getAssetUrl(event.imagePath);
  const hasPage = Boolean(event.detail);
  const registerUrl = hasPage && isUpcoming(event) ? event.detail.links?.register : '';
  return (
    <motion.article className={`ev-card ev-card--${variant}${hasPage ? ' ev-card--has-page' : ''}`} {...motionProps}>
      <button type="button" className="ev-poster" onClick={open} aria-label={`Open ${event.title} details`}>
        {poster && <span className="ev-poster-bg" style={{ backgroundImage: `url(${poster})` }} aria-hidden="true" />}
        <span className="ev-print">
          <ImageWithFallback src={event.imagePath} alt={`${event.title} poster`} title={event.title} />
        </span>
        <span className="ev-cat">{event.category}</span>
      </button>

      <div className="ev-body">
        {event.date && <p className="ev-date">{event.date}</p>}
        <h3 className="ev-title">
          <button type="button" onClick={open}>{event.title}</button>
        </h3>
        {event.subtitle && <p className="ev-sub">{event.subtitle}</p>}
        {hasPage && event.venue && variant !== 'feature' && (
          <p className="ev-venue ev-venue--inline"><MapPin size={14} aria-hidden="true" />{event.venue}</p>
        )}
        {hasPage && event.summary && <p className="ev-summary">{event.summary}</p>}
        {bulletCount > 0 && !(hasPage && event.summary) && (
          <ul className="bullets">
            {event.bullets.slice(0, bulletCount).map((b, i) => <li key={i}>{b}</li>)}
          </ul>
        )}
        <div className="ev-foot">
          {event.venue && variant === 'feature' && (
            <span className="ev-venue"><MapPin size={14} aria-hidden="true" />{event.venue}</span>
          )}
          <span className="ev-actions">
            {registerUrl && (
              <a className="btn btn-primary btn-sm" href={registerUrl} target="_blank" rel="noopener noreferrer" aria-label={`Register for ${event.title} on KonfHub (opens in a new tab)`}>
                <Ticket size={16} aria-hidden="true" /> Register
              </a>
            )}
            <button type="button" className="link-arrow" onClick={open} aria-label={`View full details for ${event.title}`}>
              View details <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </span>
        </div>
      </div>
    </motion.article>
  );
}

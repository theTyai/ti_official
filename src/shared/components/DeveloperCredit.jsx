// src/shared/components/DeveloperCredit.jsx – the footer's "Developed & maintained by" link,
// which opens the shared Sheet with the developer's photo and profile links (data/site.js).
import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Sheet from './Sheet';
import ImageWithFallback from './ImageWithFallback';
import { getAssetUrl } from '../utils/assets';
import { DEVELOPER } from '../data/site';

export default function DeveloperCredit() {
  const [open, setOpen] = useState(false);
  const { name, role, photoPath, linkedinUrl, instagramHandle } = DEVELOPER;
  const links = [
    linkedinUrl && { label: 'LinkedIn', href: linkedinUrl },
    instagramHandle && { label: `Instagram · @${instagramHandle}`, href: `https://www.instagram.com/${instagramHandle}/` },
  ].filter(Boolean);

  return (
    <>
      <p className="footer-credit">
        Developed &amp; maintained by{' '}
        <button type="button" className="footer-link footer-link--accent footer-credit-btn" onClick={() => setOpen(true)} aria-haspopup="dialog">
          {name}
        </button>
      </p>
      <AnimatePresence>
        {open && (
          <Sheet
            titleId="dev-credit-title"
            closeLabel="Close developer details"
            onClose={() => setOpen(false)}
            className="dev-sheet"
            blur={getAssetUrl(photoPath)}
            media={<ImageWithFallback src={photoPath} alt={`Portrait of ${name}`} title={name} />}
          >
            <span className="badge badge-saffron">Developed &amp; maintained by</span>
            <h2 id="dev-credit-title" className="modal-title">{name}</h2>
            <p className="ev-sub">{role}</p>
            <p className="dev-sheet-note">Designs, builds and looks after the Think India MANIT Chapter website.</p>
            <div className="dev-sheet-links">
              {links.map((l, i) => (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className={`btn btn-sm ${i === 0 ? 'btn-primary' : 'btn-ghost'}`}>
                  {l.label} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </Sheet>
        )}
      </AnimatePresence>
    </>
  );
}

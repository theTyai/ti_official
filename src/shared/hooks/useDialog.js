// src/shared/hooks/useDialog.js – what every dialog needs while it is open:
// focus moves inside (to `initialFocusRef`), Tab stays inside `panelRef`,
// Escape calls `onClose`, the page behind stops scrolling, and focus returns
// to where it was when the dialog closes. Used by Sheet and the event popup.
import { useEffect, useRef } from 'react';

const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

export function useDialog({ open = true, onClose, panelRef, initialFocusRef }) {
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.activeElement;
    const { body, documentElement: html } = document;
    const prevOverflow = body.style.overflow;
    const prevPad = body.style.paddingRight;
    // Keep the layout still when the scrollbar disappears.
    const gap = window.innerWidth - html.clientWidth;
    body.style.overflow = 'hidden';
    if (gap > 0) body.style.paddingRight = `${gap}px`;
    const raf = requestAnimationFrame(() => initialFocusRef?.current?.focus({ preventScroll: true }));

    const onKey = (e) => {
      if (e.key === 'Escape') { closeRef.current?.(); return; }
      if (e.key !== 'Tab' || !panelRef.current) return;
      const f = panelRef.current.querySelectorAll(FOCUSABLE);
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('keydown', onKey);
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPad;
      if (prev && typeof prev.focus === 'function' && document.contains(prev)) prev.focus({ preventScroll: true });
    };
  }, [open, panelRef, initialFocusRef]);
}

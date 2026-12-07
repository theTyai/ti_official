// src/utils/eventDates.js – date helpers shared by the event listings and detail pages.
const MONTHS = 'january february march april may june july august september october november december'.split(' ');

/** A full calendar date ("8 August 2026") → Date, else null. Ranges and undated events return null. */
export function exactDate(str) {
  const m = /^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/.exec((str || '').trim());
  if (!m) return null;
  const mi = MONTHS.indexOf(m[2].toLowerCase());
  return mi < 0 ? null : new Date(Number(m[3]), mi, Number(m[1]));
}

/** True when the event has an exact date that is today or later. */
export function isUpcoming(event, today = new Date()) {
  const d = exactDate(event?.date);
  if (!d) return false;
  const t = new Date(today); t.setHours(0, 0, 0, 0);
  return d >= t;
}

// src/shared/data/join.js – how to join the chapter. One source for the home page
// "Join" band (features/home/sections/CTA.jsx) and the Sampark page.
import { JOIN_FORM_URL, INSTAGRAM_HANDLE, CONTACT_EMAIL } from './site';

export const JOIN_STEPS = [
  { num: '०१', title: 'Follow us', text: `Follow ${INSTAGRAM_HANDLE} on Instagram to see what the chapter is working on.` },
  {
    num: '०२',
    title: JOIN_FORM_URL ? 'Fill the form' : 'Say hello',
    text: JOIN_FORM_URL
      ? 'Tell us about yourself and what you would like to work on.'
      : 'Send us a DM or an email with your name, branch and year.',
  },
  { num: '०३', title: 'Come to an event', text: 'Join our next workshop, drive or talk and meet the team in person.' },
];

/** A ready-made "I want to join" email to the chapter. */
export const JOIN_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('I want to join Think India MANIT')}`;

// src/shared/data/stats.js – the chapter's impact numbers, from the official chapter slides.
// This is the only place they are written: the home page, About page and Bharat Buzz
// read them from here (use STAT['<id>'] for a single figure).
export const STATS = [
  {
    id: 'instagram-views',
    value: 2500000,
    display: '2.5M+',
    words: '2.5 million', // for sentences: "crossing 2.5 million views"
    label: 'Instagram Views',
    sublabel: 'on Bharat Buzz series',
    suffix: '',
  },
  {
    id: 'block-printing',
    value: 600,
    display: '600+',
    label: 'Students',
    sublabel: 'at Block Printing Workshop',
    suffix: '+',
  },
  {
    id: 'buzz-3-views',
    value: 200000,
    display: '200K+',
    label: 'Views',
    sublabel: 'on Bharat Buzz 3.0',
    suffix: '',
  },
  {
    id: 'followers',
    value: 7828,
    display: '7,828',
    label: 'Followers',
    sublabel: 'on official Think India handle',
    suffix: '',
  },
  {
    id: 'guests',
    value: 10,
    display: '10',
    label: 'Distinguished Guests',
    sublabel: 'National leaders & experts',
    suffix: '+',
  },
];

/** One figure by id, e.g. STAT['instagram-views'].display → '2.5M+'. */
export const STAT = Object.fromEntries(STATS.map((s) => [s.id, s]));

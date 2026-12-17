// src/features/events/data/awsCommunityDayBhopal2026.js – AWS Community Day Bhopal 2026.
// Everything shown on #/events/aws-community-day-bhopal-2026 comes from this file.
// It is merged into EVENTS (./events.js), so the event also appears on the
// home page, in "Upcoming" and in the archive, using the shared EventCard.
//
// ── ADMIN: confirm before going live ──────────────────────────────────────────
// • links.register: the KonfHub checkout link, taken from the organisers' official
//   event site (acd.awsugbhopal.in). Set it to '' to hide every "Register" button.
// • Speaker photos: transparent cut-outs in src/assets/events/acd-bhopal-2026/,
//   supplied by the chapter. Leave `photo` empty to show initials instead.
// • Sponsors / community partners: add names only once they are confirmed.
// ─────────────────────────────────────────────────────────────────────────────

export const ACD_BHOPAL_2026_ID = 'aws-community-day-bhopal-2026';

export const awsCommunityDayBhopal2026 = {
  id: ACD_BHOPAL_2026_ID,
  title: 'AWS Community Day Bhopal 2026',
  subtitle: 'Building the Future with AI on AWS',
  category: 'Innovation',
  date: '20 December 2026',
  dayLabel: 'Sunday, 20 December 2026',
  startISO: '2026-12-20T08:00:00+05:30',
  time: '8:00 AM onwards',
  venue: 'SAC Auditorium, MANIT Bhopal',
  imagePath: '../assets/events/aws-community-day-bhopal-2026.svg',
  featured: true,
  summary: 'A community-led technical conference on Generative AI, agentic systems and production-ready AI on AWS, organised by AWS User Group Bhopal.',
  // Used by the shared search in the Events archive.
  bullets: [
    'A community-led technical conference organised by AWS User Group Bhopal, focusing on Generative AI, agentic systems, and building production-ready AI applications using AWS technologies.',
    'The event brings together developers, students, founders, cloud practitioners, and technology enthusiasts to learn from industry professionals and connect with the AWS developer community.',
    'Topics include Strands Agents, Amazon Kiro IDE, Amazon Bedrock & AgentCore, enterprise AI, on-device AI and DevSecOps with AI.',
    'Speakers include Jatin Mehrotra (Developer Advocate, AWS), Suyog Mittal, Shashank Chinchli, Vaibhav Shukla, Priyal Jadav and Balvinder Singh Saluja.',
  ],

  // Opens a full detail page instead of the details sheet.
  detail: {
    heroTitle: { lead: 'AWS Community Day', em: 'Bhopal 2026' },
    closing: { lead: 'See you at MANIT on', em: '20 December' },
    organiser: 'AWS User Group Bhopal',
    venueFull: 'Student Activity Centre (SAC) Auditorium, Maulana Azad National Institute of Technology (MANIT), Bhopal, Madhya Pradesh, India',
    venueShort: 'Student Activity Centre (SAC) Auditorium, MANIT Bhopal',

    links: {
      register: 'https://konfhub.com/checkout/aws-community-day-bhopal-2026',
      eventSite: 'https://acd.awsugbhopal.in/',
      map: 'https://maps.app.goo.gl/Sv9UKZRQjsvhBFYt8',
      mapEmbedQuery: 'Maulana Azad National Institute of Technology, Bhopal',
      callForSpeakers: 'https://acd.awsugbhopal.in/call-for-speakers',
      sponsor: 'https://acd.awsugbhopal.in/sponsor',
      communityPartner: 'https://acd.awsugbhopal.in/community-partner',
      volunteer: 'https://acd.awsugbhopal.in/volunteer',
      ambassadorTerms: 'https://acd.awsugbhopal.in/community-creator-ambassador-terms',
    },

    description: [
      'A community-led technical conference organised by AWS User Group Bhopal, focusing on Generative AI, agentic systems, and building production-ready AI applications using AWS technologies.',
      'The event brings together developers, students, founders, cloud practitioners, and technology enthusiasts to learn from industry professionals and connect with the AWS developer community.',
    ],

    // icon: a lucide-react icon name, mapped in EventDetailPage.
    topics: [
      { icon: 'Network', title: 'Strands Agents', text: 'Building and orchestrating multi-agent systems.' },
      { icon: 'CodeXml', title: 'Amazon Kiro IDE', text: 'AI-assisted, spec-driven software development.' },
      { icon: 'Rocket', title: 'Amazon Bedrock & AgentCore', text: 'Taking AI agents to production.' },
      { icon: 'Briefcase', title: 'Enterprise AI', text: 'Security, scalability, and production workloads.' },
      { icon: 'Cpu', title: 'On-device AI', text: 'Model optimization and edge inference.' },
      { icon: 'ShieldCheck', title: 'DevSecOps with AI', text: 'Security integrated into every development stage.' },
    ],

    audience: [
      'Software developers and engineers',
      'AI/ML and Generative AI engineers',
      'Cloud engineers and solution architects',
      'DevOps and platform engineers',
      'Students and technology enthusiasts',
      'Startup founders',
      'AWS practitioners',
    ],

    learn: [
      'Understanding the current AWS AI ecosystem',
      'Amazon Bedrock, AgentCore, and AI agents',
      'AI-powered development using Kiro',
      'Real-world approaches to production AI',
      'Networking with industry professionals and developers',
    ],

    speakers: [
      { name: 'Jatin Mehrotra', role: 'Developer Advocate, AWS', keynote: true, photo: 'acd-bhopal-2026/speaker-jatin-mehrotra.webp' },
      { name: 'Suyog Mittal', role: 'Senior AWS Solutions Architect & Cloud Consultant', photo: 'acd-bhopal-2026/speaker-suyog-mittal.webp' },
      { name: 'Shashank Chinchli', role: 'Senior Solutions Architect, GitLab', photo: 'acd-bhopal-2026/speaker-shashank-chinchli.webp' },
      { name: 'Vaibhav Shukla', role: 'Technical Product Lead, PMC', photo: 'acd-bhopal-2026/speaker-vaibhav-shukla.webp' },
      { name: 'Priyal Jadav', role: 'Senior Cloud Engineer, PMC', photo: 'acd-bhopal-2026/speaker-priyal-jadav.webp' },
      { name: 'Balvinder Singh Saluja', role: 'Senior Architect, AI, BCG Platinion, Boston Consulting Group', photo: 'acd-bhopal-2026/speaker-balvinder-singh-saluja.webp' },
    ],

    discount: {
      code: 'THINKINDIA200',
      amount: '₹200 off',
      label: 'Think India community discount',
      text: 'Apply code THINKINDIA200 at KonfHub checkout for a ₹200 discount on any available seat purchase.',
    },

    // status: 'sold-out' | 'available' | 'coming-soon'. Only 'available' links to KonfHub.
    tickets: [
      {
        name: 'Super Early Bird', price: '₹499', status: 'sold-out',
        perks: ['Access to keynote sessions and technical talks', 'Breakfast, lunch and evening snacks', 'Exclusive AWS Community Day laptop bag', 'Official event ID card', 'Community quizzes and networking'],
      },
      {
        name: 'Early Bird', price: '₹699', status: 'available', highlight: true, flag: 'Now selling',
        perks: ['Full conference access', 'Breakfast, lunch and evening snacks', 'Exclusive event laptop bag', 'Official event ID card', 'Interactive quizzes and activities', 'Networking with developers and industry professionals'],
      },
      {
        name: 'Regular', price: '₹899', status: 'coming-soon',
        perks: ['Full conference access', 'Meals and snacks', 'Laptop bag and event ID card', 'Community activities and networking'],
        offer: '10% off when you buy 10 Regular tickets in one order',
      },
      {
        name: 'Community Patron', price: '₹2,499', status: 'coming-soon', wide: true, flag: 'Optional supporter pass',
        perks: ['Optional supporter pass', 'Same conference access as standard passes', 'Reserved front-row seating', 'Extra event merchandise', 'Optional thank-you by name at the event, with consent'],
      },
    ],

    schedule: [
      { time: '8:00 AM – 9:30 AM', title: 'Arrival, breakfast and ID card collection' },
      { time: 'After 9:30 AM', title: 'Welcome and technical talks' },
      { time: 'Throughout the event', title: 'Community quiz, activities, goodies and networking' },
    ],
    scheduleNote: 'Individual session timings will be shared by the organisers closer to the day.',

    // included: true only for items every verified attendee receives.
    merch: [
      { icon: 'Backpack', image: 'acd-bhopal-2026/swag-bag.webp', name: 'Exclusive AWS Community Day Bhopal laptop bag', included: true,
        text: 'The main take-home of the day. Every verified attendee receives the exclusive ACD Bhopal 2026 laptop bag.' },
      { icon: 'IdCard', image: 'acd-bhopal-2026/swag-id-card.webp', name: 'Official event ID card', included: true,
        text: 'Collected at the registration desk between 8:00 and 9:30 AM, and included with every pass.' },
      { icon: 'Shirt', image: 'acd-bhopal-2026/swag-tshirt.webp', name: 'Official event T-shirt',
        text: 'Given out as a reward or perk through activities and selection. Not every attendee will receive one.' },
      { icon: 'Coffee', image: 'acd-bhopal-2026/swag-mug.webp', name: 'Coffee mug',
        text: 'A reward or promotional giveaway, depending on activities and availability.' },
      { icon: 'GlassWater', image: 'acd-bhopal-2026/swag-bottle.webp', name: 'Water bottle',
        text: 'A reward or promotional giveaway, depending on activities and availability.' },
      { icon: 'Gift', image: 'acd-bhopal-2026/swag-gift.webp', name: 'Premium goodies',
        text: 'Special rewards for selected participants.' },
      { icon: 'Sticker', image: 'acd-bhopal-2026/swag-stickers.webp', name: 'Stickers and small goodies',
        text: 'Limited quantities, handed out through the day while stocks last.' },
    ],
    // The organisers' swag artwork (shared by the chapter). It shows concept designs, not final products.
    swagImage: 'acd-bhopal-2026/swag-collection.webp',
    swagImageNote: 'Swag artwork by AWS User Group Bhopal. It shows concept designs, not final products.',
    merchNote: 'Only the laptop bag and event ID card are included for every verified attendee. Other goodies depend on eligibility, activities, selection and availability.',

    // Words that scroll across the page between the swag and ticket sections.
    marquee: ['Bhopal 2026', 'City of Lakes', 'Build with AI', 'Agents on AWS', 'Learn together', 'Community first', 'See you on 20 December', 'Cloud & chai'],

    // Home-page popup: opens when the visitor scrolls down past the hero (or after
    // fallbackMs). Closing it hides it for the rest of that visit. enabled: false turns it off.
    promo: { enabled: true, fallbackMs: 12000 }, // opens on scrolling past the hero, or after 12 s

    // Add confirmed names only, e.g. { name: 'Company', url: 'https://…' }.
    sponsors: [],
    communityPartners: [],
  },
};

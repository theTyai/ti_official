// src/features/team/team.js – Verified MANIT Bhopal leadership, Think India faculty coordinator,
// and student team data. Names, designations, and portraits are sourced from official
// MANIT Bhopal pages (manit.ac.in/director, manit.ac.in/deans, manit.ac.in/content/think-india).

export const INSTITUTE_DIRECTOR = {
  id: 'prof-kk-shukla',
  name: 'Prof. Karunesh Kumar Shukla',
  designation: 'Director, MANIT Bhopal',
  badge: 'Head of Institution',
  qualifications: 'Ph.D., IIT Delhi · Structural & Computational Mechanics',
  summary:
    'Prof. Karunesh Kumar Shukla serves as the Director of Maulana Azad National Institute of Technology (MANIT), Bhopal. Prior to leading MANIT, he served as Director of NIT Jamshedpur for over five years, bringing decades of academic leadership, structural engineering research, and institution building.',
  imagePath: '../assets/team/director-kk-shukla.webp',
  profileUrl: 'https://www.manit.ac.in/director',
};

export const INSTITUTE_DEANS = [
  {
    id: 'dr-rk-baghel',
    name: 'Dr. R. K. Baghel',
    designation: 'Dean, Planning & Development',
    shortCode: 'P&D',
    rank: 'Professor · ECE',
    email: 'deanpd@manit.ac.in',
    imagePath: '../assets/team/dean-rk-baghel.webp',
    profileUrl: 'https://www.manit.ac.in/content/dr-rkbaghel',
  },
  {
    id: 'dr-deepak-singh-tomar',
    name: 'Dr. Deepak Singh Tomar',
    designation: 'Dean, Research & Consultancy',
    shortCode: 'R&C',
    rank: 'Professor · CSE',
    email: 'deanrc@manit.ac.in',
    imagePath: '../assets/team/dean-ds-tomar.webp',
    profileUrl: 'https://www.manit.ac.in/content/dr-deepak-singh-tomar',
  },
  {
    id: 'dr-rn-yadav',
    name: 'Dr. R. N. Yadav',
    designation: 'Dean, Student Welfare',
    shortCode: 'SW',
    rank: 'Professor · ECE',
    email: 'deansw@manit.ac.in',
    imagePath: '../assets/team/dean-rn-yadav.webp',
    profileUrl: 'https://www.manit.ac.in/content/dr-r-n-yadav',
  },
  {
    id: 'dr-shailendra-jain',
    name: 'Dr. Shailendra Jain',
    designation: 'Dean, Academic',
    shortCode: 'Academic',
    rank: 'Professor (HAG) · Electrical',
    email: 'deanacademic@manit.ac.in',
    imagePath: '../assets/team/dean-shailendra-jain.webp',
    profileUrl: 'https://www.manit.ac.in/content/dr-shailendra-jain',
  },
  {
    id: 'dr-sushma-gupta',
    name: 'Dr. Sushma Gupta',
    designation: 'Dean, Faculty Welfare',
    shortCode: 'FW',
    rank: 'Professor · Electrical',
    email: 'deanfw@manit.ac.in',
    imagePath: '../assets/team/dean-sushma-gupta.webp',
    profileUrl: 'https://www.manit.ac.in/content/dr-sushma-gupta-0',
  },
  {
    id: 'dr-anupama-sharma',
    name: 'Dr. Anupama Sharma',
    designation: 'Dean, Institutional Development & International Relations',
    shortCode: 'ID & IR',
    rank: 'Professor · Architecture & Planning',
    email: 'deanid@manit.ac.in',
    imagePath: '../assets/team/dean-anupama-sharma.webp',
    profileUrl: 'https://www.manit.ac.in/content/dr-anupama-sharma',
  },
];

export const FACULTY_COORDINATOR = {
  id: 'dr-gaurav-upadhyay',
  name: 'Dr. Gaurav Upadhyay',
  designation: 'Faculty Coordinator, Think India MANIT',
  academicRole: 'Assistant Professor, Department of Electronics & Communication Engineering (ECE)',
  institution: 'Maulana Azad National Institute of Technology (MANIT), Bhopal',
  coCoordinator: 'Dr. Atul Kumar (Co-coordinator, Dept. of ECE)',
  email: 'gaurav@manit.ac.in',
  summary:
    'Dr. Gaurav Upadhyay guides the Think India MANIT Bhopal chapter as its official Faculty Coordinator alongside Co-coordinator Dr. Atul Kumar. An Assistant Professor in the Department of Electronics & Communication Engineering, his research spans microwave antennas, RF systems, optical communication, and Digital Bharat positioning technologies.',
  highlights: [
    'Faculty Coordinator, Think India (MANIT Bhopal)',
    'Assistant Professor, Department of ECE',
    'PI: Digital Bharat Positioning & Energy Harvesting Projects',
  ],
  imagePath: '../assets/team/coord-gaurav-upadhyay.webp',
  profileUrl: 'https://www.manit.ac.in/content/dr-gaurav-upadhyay',
  clubUrl: 'https://www.manit.ac.in/content/think-india',
};

export const STUDENT_TEAM = {
  groupPhotoPath: '../assets/team/team-group.webp',
  groupPhotoAlt: 'Think India MANIT Bhopal student team members gathered on campus',
  groupCaption: 'Think India MANIT Bhopal — Student Chapter Collective',
  studentCoordinators: [
    { name: 'Gauransh Pandey', role: 'Student Coordinator' },
    { name: 'Satish Bharti', role: 'Student Coordinator' },
  ],
  lead: 'Driven by student volunteers across undergraduate, postgraduate, and doctoral programmes at MANIT Bhopal.',
  paragraphs: [
    'Think India MANIT brings together engineering, architecture, planning, and science students who unite academic rigour with civic commitment and cultural consciousness.',
    'From coordinating national platforms, technical AI & cloud workshops, and ECI voter awareness campaigns to producing Bharat Buzz and reviving traditional Indian crafts on campus, student members lead every initiative from concept to execution.',
  ],
  wings: [
    { name: 'Events & Summits', desc: 'Campus conclaves, hackathons, and technical workshops.' },
    { name: 'Bharat Buzz & Media', desc: 'Research-driven video storytelling and digital outreach.' },
    { name: 'Design & Heritage', desc: 'Visual identity, traditional arts, and cultural exhibitions.' },
    { name: 'Civic & Campus Outreach', desc: 'Voter awareness, Swachhata drives, and community service.' },
  ],
};

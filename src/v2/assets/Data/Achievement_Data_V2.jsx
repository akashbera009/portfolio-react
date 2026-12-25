// v2 Achievements data — structured for the new left-pills+works / right-cards
// layout per PLAN_V2.md §7. Kept separate from v1's Achievement_Data.jsx
// (decision 4) so v1's masonry grid stays intact.
//
// Three exports:
//   pills  — visual filter pills (no click filter yet per decision 6)
//   works  — short list of 4 entries shown on the LEFT below the pills
//   cards  — richer cards shown on the RIGHT (image/icon, title, description, optional link/badge)
//
// Seeded from v1 Achievement_Data so the section is meaningful out of the
// box. User can edit / extend / swap freely.

export const pills = ['All', 'Certifications', 'Awards', 'Talks'];

export const works = [
  {
    icon: '🏆',
    title: 'AceHack 4.0 — Top 15 / 300+ teams',
    date: 'June 2024',
  },
  {
    icon: '📄',
    title: 'Research Paper — DWWP System',
    date: 'Springer 2025',
  },
  {
    icon: '🎤',
    title: 'Organizer — AceHack 2.0 & 3.0',
    date: '2023–2024',
  },
  {
    icon: '💻',
    title: 'TechUtopia — College Fest Website Lead',
    date: '2024',
  },
];

export const cards = [
  {
    title: 'NPTEL — Python & Data Science',
    description: 'Certified in Python, Data Science with Python, and C Programming. Average score: 80%.',
    badge: 'Certification',
    accentColor: '#6C5CE7',
    icon: '📊',
    link: null,
  },
  {
    title: 'AWS — SysOps',
    description: 'Hands-on experience with Amazon AWS via the SysOps certification track.',
    badge: 'Certification',
    accentColor: '#FF6B6B',
    icon: '☁️',
    link: null,
  },
  {
    title: 'AceHack 4.0 — Top 15',
    description: 'Top 15 of 300+ teams at a national hackathon for an IoT-based smart water management solution.',
    badge: 'Award',
    accentColor: '#FF9F43',
    icon: '🏆',
    link: 'https://github.com/akashbera009/DWWP_2.0',
  },
  {
    title: 'Research Paper — DWWP System',
    description: 'Published in Springer as part of a smart IoT systems conference proceedings.',
    badge: 'Publication',
    accentColor: '#27AE60',
    icon: '📄',
    link: null,
  },
];

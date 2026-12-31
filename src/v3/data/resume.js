// The text of the page at /resume. It has the same wording as the PDF behind its download
// button, so a new resume means two changes: replace the PDF in public/, and edit this file.
export const resumePdf = '/Akash-Bera-Resume.pdf';

export const resume = {
  name: 'Akash Bera',
  email: 'akashbera102003@gmail.com',
  phone: '+91 75860 68924',
  place: 'Jaipur, Rajasthan',
  links: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      text: 'linkedin.com/in/akash-bera-5a3009250/',
      href: 'https://www.linkedin.com/in/akash-bera-5a3009250/',
    },
    {
      id: 'github',
      label: 'GitHub',
      text: 'github.com/akashbera009',
      href: 'https://github.com/akashbera009',
    },
  ],
  summary:
    'Software Engineer with 1+ year of experience at DianApps Technologies, delivering client projects across mobile (React Native), web (Next.js) and backend (Python, Django, PostgreSQL). Contributed to 5 client products in travel, fashion, food delivery, healthcare and sports, including platforms serving 5,000+ production users. Fast learner who picked up Django and DRF within a month on a live project; comfortable owning delivery solo or as part of a team.',
  skills: [
    {
      label: 'Primary Skills',
      text: 'React Native (Android & iOS, Native Modules), Next.js, React.js, Python, Django, Django REST Framework, PostgreSQL, REST APIs',
    },
    {
      label: 'Technical / Secondary Skills',
      text: 'JavaScript, Java, SQL, C | Node.js, Express.js, FastAPI | MySQL, SQLite, Firebase | AWS (EC2, S3), Docker, Git/GitHub, Postman | Gemini API, Hugging Face',
    },
  ],
  experience: {
    company: 'DianApps Technologies',
    role: 'Software Engineer Trainee',
    dates: 'Sep 2025 – Present',
    label: 'Roles & Responsibilities',
    text: 'Develop and maintain live client projects across React Native mobile apps, Next.js web apps and Django/DRF backends; worked on 5 client projects (below), owning implementation and delivery of assigned modules.',
  },
  projects: [
    {
      name: 'Thousand Greens',
      dates: 'Jul 2026 – Present',
      text: 'Golf club networking and game-booking platform serving 5,000+ production users. As one of the two core developers, owned delivery of complex, interdependent features with a primary focus on the React Native mobile app, including custom native module changes to meet platform-specific requirements. Also built the web platform and backend in Next.js, designing REST APIs and managing data flow across a large, production-scale codebase while keeping it maintainable.',
    },
    {
      name: 'Zuumm',
      dates: 'Oct 2026 – Present',
      text: 'AI-powered travel platform for flight and stay bookings and custom package building, serving 1,100+ users. Worked primarily on the Django backend with PostgreSQL, building and maintaining server-side logic and REST APIs for booking and package workflows, and resolved frontend issues in Next.js. Currently gaining hands-on exposure to the platform’s AI agent workflows.',
    },
    {
      name: 'Wanderobe',
      dates: 'Feb 2026 – Present',
      text: 'Premium fashion delivery platform for hotels. Owned the mobile frontend of the cross-platform Android and iOS apps built in React Native. Developed 10+ screens, implemented 20+ features and resolved 100+ bugs, improving overall stability. Went beyond development to enhance the user experience, proactively identifying and proposing corrections to user flows that were adopted into the product.',
    },
    {
      name: 'Loveya – Customer & Restaurant Apps',
      dates: 'Aug 2026 – Sep 2026',
      text: 'Food delivery platform with dedicated customer and restaurant apps. Worked as part of a cross-functional team, contributing most heavily to the React Native mobile apps. Also built backend workflows in Django with PostgreSQL and supported the web frontend, collaborating closely across the team to deliver both apps.',
    },
    {
      name: 'Divya Santan',
      dates: 'Nov 2026 – Present',
      text: 'Healthcare app focused on pregnancy care, currently in pre-release development. Working on the backend, building server-side features and REST APIs.',
    },
  ],
  education: [
    {
      name: 'BTech in Computer Science, University of Engineering and Management, Jaipur',
      years: '2022 - 2026',
      result: 'GPA: 8.9/10',
    },
    {
      name: 'Class XII (PCM), Kharar Sri Aurobindo Vidyamandir',
      place: '(Kharar, West Bengal)',
      years: '2020 - 2022',
      result: 'Percentage: 91%',
    },
  ],
  achievements: [
    {
      label: 'Achievements',
      items: [
        'AceHack 4.0 – ranked 15th of 300+ teams (2025)',
        'eLitmus pH Test 89.08, 99.63 percentile in Verbal (2025)',
        'Published a research paper on an IoT-based water wastage prevention system',
        'DUHacks 2.0 – full-stack app in 12 hours (2024)',
        'AceHack 3.0 – organizer and website developer (2024)',
      ],
    },
    {
      label: 'Certifications',
      items: [
        'Claude Code – Anthropic',
        'AWS SysOps Administrator Associate',
        'NPTEL Programming in C (Elite + Gold) – IIT Kharagpur',
        'NPTEL Joy of Computing Using Python – IIT Madras',
        'Cambridge English Linguaskill',
      ],
    },
  ],
};

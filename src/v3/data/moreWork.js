// The folders in "Things I built on my own time", in order. `picture` names one in
// screens/MoreWork/Picture.jsx. Every claim here is backed by my-info/projects/personal/.
export const moreWork = [
  {
    name: 'Water saver',
    text: 'Shuts the water off at a set limit, even with no internet.',
    tag: 'Live',
    picture: 'water',
    role: 'Built by two of us',
    does: [
      'A device that counts water and closes a real valve',
      'Dashboards for residents and administrators',
      'A mobile app with payments and receipts',
    ],
    hardPart:
      'The limit has to hold when the home internet is down. So the device makes the decision itself, remembers its last state, and treats the cloud as something to sync with.',
    tools: 'ESP32, Arduino C++, React, Firebase, Razorpay, React Native',
    links: [
      { label: 'See it live', href: 'https://dwwp-20.vercel.app' },
      { label: 'Code', href: 'https://github.com/akashbera009/DWWP_2.0' },
    ],
  },
  {
    name: 'YuktiVerse',
    text: 'Turns your notes and PDFs into summaries and quizzes.',
    tag: 'Live',
    picture: 'yuktiverse',
    role: 'Built by two of us',
    does: [
      'A notebook where any text box can ask AI to explain',
      'PDF summaries and multiple-choice tests',
      'Resume feedback and coding practice',
    ],
    hardPart:
      'Asking the model the same thing twice costs time and quota. Each short explanation is saved inside its text box and checked first, with an option to refresh it.',
    tools: 'React, Node.js, Express, MongoDB, Gemini API',
    links: [
      { label: 'See it live', href: 'https://yukti-verse.vercel.app/' },
      { label: 'Code', href: 'https://github.com/akashbera009/YuktiVerse' },
    ],
  },
  {
    name: 'Meridian',
    text: 'Turns a 17-week AI plan into a list for tonight.',
    tag: 'In use',
    picture: 'meridian',
    role: 'My own idea, design and build, with AI assistance',
    does: [
      'Opens on tonight’s tasks, with a timer',
      'Keeps laptop and phone in step',
      'Shows if the plan is ahead or behind',
    ],
    hardPart:
      'The first sync reported success even when a save had failed. I made failures visible first, then replaced it with sign-in and a private cloud document.',
    tools: 'JavaScript with no framework, Firebase, GitHub Pages',
    // No live link: signed-out visitors see an empty plan that looks far behind.
    links: [{ label: 'Code', href: 'https://github.com/akashbera009/meridian' }],
  },
  {
    name: 'Inventory management',
    text: 'Stock, warehouses and orders, for staff and buyers.',
    tag: 'Code only',
    picture: 'inventory',
    role: 'Built alone, backend and frontend',
    does: [
      'Four roles: admin, manager, staff and buyer',
      'A shop with a cart and a simulated payment',
      'Bulk import from CSV and hourly low-stock checks',
    ],
    hardPart:
      'A pending order should hold stock without counting it as sold. Available and reserved are kept apart, and every change is tied to an order step.',
    tools: 'Django, PostgreSQL, Redis, Celery, React, TypeScript',
    links: [
      { label: 'Code', href: 'https://github.com/akashbera009/inventory_management_system' },
    ],
  },
];

// What the laptop types before it shows the folders
export const ownTerminal = { commands: ['cd ..', 'open own-projects'] };

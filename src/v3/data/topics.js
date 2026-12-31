// Order matters: topics and projects appear on scroll in this order, and each
// project needs a matching laptop screen in components/Laptop/screens/.
// Every claim here is backed by my-info/projects/.

export const topics = [
  {
    id: 'mobile',
    nav: 'Mobile',
    title: 'Mobile apps',
    text: 'React Native for Android and iOS, with Swift or Kotlin when the platform needs it.',
    command: 'yarn start',
    output: ['$ react-native start', 'Starting Metro'],
    ready: 'port 8081',
    projects: [
      {
        name: 'TotalGhar',
        text: 'A shop for building materials. I built the whole app alone, brick slider included.',
        stack: 'React Native, TypeScript',
      },
      {
        name: 'Wanderobe',
        text: 'Clothes delivered to hotel guests. I moved the app from React Native 0.77 to 0.88 and fixed a launch crash on iOS.',
        stack: 'React Native, Objective-C++',
      },
      {
        name: 'Thousand Greens',
        text: 'Golf clubs and game booking. I wrote one native module twice, in Swift and in Kotlin, so both phones behave the same.',
        stack: 'Swift, Kotlin, TypeScript',
      },
    ],
  },
  {
    id: 'web',
    nav: 'Web',
    title: 'Websites',
    text: 'Next.js and React, for customers and for the people running the business.',
    command: 'npm run dev',
    output: ['> next dev', 'Local  http://localhost:3000'],
    ready: '',
    projects: [
      {
        name: 'TotalGhar',
        text: 'The storefront, and the admin panel that runs the store. The order you just placed arrives here live.',
        stack: 'Next.js, React',
      },
      {
        name: 'Zuumm',
        text: 'Flights and stays. I built the sorting, and a seat map that finds the cheapest seat in one click.',
        stack: 'Next.js, Material UI',
      },
      {
        name: 'Loveya',
        text: 'Food delivery. I built the story editor, with video that can sit anywhere in the text.',
        stack: 'React, Lexical',
      },
    ],
  },
  {
    id: 'backend',
    nav: 'Backend',
    title: 'Backends',
    text: 'Django and Node.js. The rules live on the server, with tests around them.',
    command: 'python manage.py runserver',
    output: ['System check: no issues', 'Starting server'],
    ready: 'http://127.0.0.1:8000',
    projects: [
      {
        name: 'TotalGhar',
        text: 'The same order, saved first and announced after. Payments are confirmed here, with about 440 tests.',
        stack: 'Django, PostgreSQL, Redis',
      },
      {
        name: 'Zuumm',
        text: 'Group tours, and checks that stop anyone paying for a hotel price that has expired.',
        stack: 'Django, Celery',
      },
      {
        name: 'Thousand Greens',
        text: 'Business rules kept in small modules, each with its own tests.',
        stack: 'Node.js, PostgreSQL, Jest',
      },
    ],
  },
  {
    id: 'ai',
    nav: 'AI',
    title: 'AI features',
    text: 'Language models inside real products, and the parts behind them as I learn them.',
    command: 'uv run main.py',
    output: ['Loading tools', 'Model connected'],
    ready: 'http://127.0.0.1:8000',
    projects: [
      {
        name: 'Zuumm',
        text: 'I extended its travel assistant. The model reads the request, and code writes the summary from real results.',
        stack: 'LangGraph, FastAPI',
      },
      {
        name: 'Noto',
        text: 'My own notes app. One model shortens the note and a second rewrites it so it reads naturally.',
        stack: 'FastAPI, Hugging Face',
      },
      {
        name: 'Learning now',
        text: 'Small working programs, one for each part: tool calling, search over documents and a chat API.',
        stack: 'Python, FastAPI, pgvector',
      },
    ],
  },
];

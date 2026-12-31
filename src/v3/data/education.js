import aurobindoVidyamandir from '../assets/aurobindo-vidyamandir.webp';
import kismatDirghagram from '../assets/kismat-dirghagram.webp';
import uemJaipur from '../assets/uem-jaipur.webp';

// Backed by my-info/profile/education.json. Front card first.
// `photo` and `about` are in the small card that opens from the name of the place.
// `folder` is what the laptop types to open the card.
// `tone` is the card's colour, one of the .tone-* in education.css.
export const education = [
  {
    label: 'College',
    folder: 'college',
    years: '2022–2026',
    result: 'B.Tech', // shown while the card is behind another one
    name: 'B.Tech in Computer Science',
    place: 'University of Engineering & Management, Jaipur',
    photo: uemJaipur,
    about: 'Computer Science, with a focus on full-stack web development and software engineering.',
    tone: 1,
    grades: [8.29, 7.95, 8.93, 9.29, 9.52, 9.37, 9.5, 9.36], // one per semester, out of 10
    job: { fromSemester: 7, text: 'Also working at DianApps' },
  },
  {
    label: 'Class 12',
    folder: 'class-12',
    years: '2020–2022',
    result: '91.2%',
    name: 'Science: physics, chemistry, maths',
    place: 'Kharar Sri Aurobindo Vidyamandir',
    photo: aurobindoVidyamandir,
    about: 'Science stream, and my first hands-on programming.',
    tone: 2,
  },
  {
    label: 'Class 10',
    folder: 'class-10',
    years: '2014–2020',
    result: '93.2%',
    name: 'Secondary school',
    place: 'Kismat Dirghagram High School',
    photo: kismatDirghagram,
    about: 'Where I built my foundation in maths, science and language.',
    tone: 3,
  },
];

// What the laptop types before it opens the cards
export const educationCommand = 'cd education';

export const educationText =
  'My grades climbed from 7.95 to 9.5, and stayed above 9.3 while I worked at DianApps.';

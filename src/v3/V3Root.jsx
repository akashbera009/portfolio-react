// Version 3, at /v3. Dark charcoal page with one laptop that shows the work.
// Self-contained: nothing here is imported by v1 or v2.
import { useRef } from 'react';
import Showcase from './screens/Showcase/Showcase';
import MoreWork from './screens/MoreWork/MoreWork';
import Education from './screens/Education/Education';
import Achievements from './screens/Achievements/Achievements';
import Contact from './screens/Contact/Contact';
import './v3Root.css';

function V3Root() {
  const contact = useRef(null);
  const goToContact = () => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    contact.current.scrollIntoView({ behavior: still ? 'instant' : 'smooth' });
  };

  return (
    <main className="v3">
      <Showcase onContact={goToContact} />
      <MoreWork />
      <Education />
      <Achievements />
      <Contact ref={contact} />
    </main>
  );
}

export default V3Root;

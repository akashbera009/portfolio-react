// Version 3, at /v3. Dark charcoal page with one laptop that shows the work.
// Self-contained: nothing here is imported by v1 or v2.
import { useEffect, useRef } from 'react';
import Showcase from './screens/Showcase/Showcase';
import Education from './screens/Education/Education';
import Finale from './screens/Finale';
import { loadSplitforms } from './screens/Contact/sendLetter';
import { followSections } from './analytics/followSections';
import { startAnalytics } from './analytics/track';
import './v3Root.css';

function V3Root() {
  const contact = useRef(null);
  const showcase = useRef(null); // the laptop of the projects
  const spot = useRef(null); // where the laptop is in Education
  const screen = useRef(null); // what it shows there
  useEffect(loadSplitforms, []);
  useEffect(() => {
    startAnalytics();
    return followSections();
  }, []);
  const goToContact = () => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    contact.current.scrollIntoView({ behavior: still ? 'instant' : 'smooth' });
  };

  return (
    <main className="v3">
      <Showcase ref={showcase} onContact={goToContact} />
      <Education laptopSpot={spot} screen={screen} />
      <Finale ref={contact} showcase={showcase} educationSpot={spot} screen={screen} />
    </main>
  );
}

export default V3Root;

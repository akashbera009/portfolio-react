// Achievements and Contact share one laptop: it goes from the first to the table in the
// second, and once it is placed there the letter opens.
import { forwardRef, useRef, useState } from 'react';
import Achievements from './Achievements/Achievements';
import Contact from './Contact/Contact';

const Finale = forwardRef(function Finale({ showcase, educationSpot, screen }, contact) {
  const spot = useRef(null); // the laptop's place on the table
  const [placed, setPlaced] = useState(null); // null when the letter does not wait for it
  return (
    <>
      <Achievements
        spot={spot}
        onPlaced={setPlaced}
        showcase={showcase}
        educationSpot={educationSpot}
        screen={screen}
      />
      <Contact ref={contact} laptopSpot={spot} laptopPlaced={placed} />
    </>
  );
});

export default Finale;

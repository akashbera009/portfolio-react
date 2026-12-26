// The Mac's file window with the own projects. Its folders fly out of the laptop and
// become the ones in screens/MoreWork (screens/Showcase/folders.js).
import { TitleBar } from '../Window';
import { moreWork } from '../../../data/moreWork';
import { ICONS } from '../../../screens/MoreWork/icons';

const Finder = () => (
  <div className="finder">
    <TitleBar title="own-projects" />
    <div className="finder-items">
      {moreWork.map(({ name, picture }) => (
        <span key={name} className="finder-item" data-finder-item>
          <span className="finder-folder">
            <svg viewBox="0 0 24 24">
              <path d={ICONS[picture]} />
            </svg>
          </span>
          {name}
        </span>
      ))}
    </div>
  </div>
);

export default Finder;

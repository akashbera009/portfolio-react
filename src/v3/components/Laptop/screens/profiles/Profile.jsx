// Shared by every profile screen: the link around it and the usual top row.
import { track } from '../../../../analytics/track';
import Icon from '../../../Icon/Icon';
import './profile.css';

// The whole screen is a link. The keyboard and screen readers use the same links
// in the text beside the laptop, so these are left out for them.
// `bright` is for white pages: they light up the laptop's keys.
export const Profile = ({ id, href, bright, children }) => (
  <a
    className={`profile deck-item profile-${id}`}
    href={href}
    target="_blank"
    rel="noreferrer"
    tabIndex={-1}
    draggable="false"
    data-bright={bright}
    onClick={() => track('profile_open', { item: id, place: 'laptop' })}
  >
    {children}
  </a>
);

export const Site = ({ name, user }) => (
  <p className="profile-site">
    {name} <span>{user}</span>
    <i className="profile-open">
      Open
      <Icon name="open" />
    </i>
  </p>
);

// The small version beside the laptop. Clicking it puts that profile on the laptop.
export const Preview = ({ id, label, short: [number, unit], children }) => (
  <button type="button" className={`preview preview-${id}`} tabIndex={-1} data-preview>
    <span className="preview-body">
      <strong>{label}</strong>
      <span className="preview-picture is-on">{children}</span>
      <b>{number}</b>
      <span>{unit}</span>
    </span>
  </button>
);

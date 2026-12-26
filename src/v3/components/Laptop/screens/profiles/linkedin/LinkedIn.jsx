// Follows the layout of the real page: dark cover, photo over its edge, then
// name and headline with the workplace and university on the right.
import photo from '../../../../../assets/akash.png';
import Icon from '../../../../Icon/Icon';
import { Reveal } from '../../../Window';
import { Preview, Profile } from '../Profile';
import './linkedin.css';

const MENU = ['home', 'people', 'jobs', 'chat', 'bell'];

const Cover = ({ name, title, email }) => (
  <div className="linkedin-cover">
    <svg className="cover-waves" viewBox="0 0 64 22">
      {[2, 9, 16].map((y) => (
        <path key={y} d={`M1 ${y}l7.75 5 7.75-5 7.75 5 7.75-5 7.75 5 7.75-5 7.75 5 7.75-5`} />
      ))}
    </svg>
    <i className="cover-dots" />
    <div className="cover-text">
      <b>{name}</b>
      <span>{title}</span>
      <small>
        <Icon name="contact" />
        {email}
      </small>
    </div>
  </div>
);

export const LinkedInPreview = (data) => (
  <Preview {...data}>
    <img src={photo} alt="" />
  </Preview>
);

const LinkedIn = ({ id, href, name, headline, connections, cover, places }) => (
  <Profile id={id} href={href} bright>
    <div className="linkedin-bar">
      <b>in</b>
      <span>
        <Icon name="search" />
        Search
      </span>
      {MENU.map((item) => (
        <Icon key={item} name={item} />
      ))}
      <img src={photo} alt="" />
    </div>
    <div className="linkedin-card">
      <Cover name={name} {...cover} />
      <img className="linkedin-photo" src={photo} alt="" />
      <div className="linkedin-who">
        <h4>{name}</h4>
        <p>{headline}</p>
        <p className="linkedin-connections">
          <b>{connections}</b> connections
        </p>
        <p className="linkedin-button">
          View profile
          <Icon name="open" />
        </p>
      </div>
      <div className="linkedin-places">
        {places.map(({ name: place, mark, colour }, i) => (
          <Reveal key={place} order={i + 1}>
            <i style={{ '--colour': colour }}>
              <small>{mark}</small>
            </i>
            {place}
          </Reveal>
        ))}
      </div>
    </div>
  </Profile>
);

export default LinkedIn;

// Each topic begins by running its own command on the laptop.
import Icon from '../Icon/Icon';
import { TitleBar } from './Window';
import { topics } from '../../data/topics';

const Boot = () => (
  <div className="boot" data-el="boot">
    {topics.map(({ id, command, output, ready }, i) => (
      <div key={id} className={`boot-topic topic-${i}`}>
        <TitleBar title="terminal" />
        <div className="boot-text">
          <p>
            <b>~/{id} $</b> <span data-command={command} />
            <i className="boot-cursor" />
          </p>
          {output.map((line) => (
            <p key={line} className="boot-line">
              {line}
            </p>
          ))}
          <p className="boot-line">
            <b>ready</b> {ready}
          </p>
        </div>
        <Icon name={id} />
      </div>
    ))}
  </div>
);

export default Boot;

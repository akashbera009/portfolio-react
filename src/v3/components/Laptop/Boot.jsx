// Each topic begins by running its own command on the laptop.
import Icon from '../Icon/Icon';
import { TitleBar } from './Window';
import { ownTerminal } from '../../data/moreWork';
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
    {/* Out of the last topic's folder and into the own projects */}
    <div className="boot-topic topic-3">
      <TitleBar title="terminal" />
      <div className="boot-text">
        {ownTerminal.commands.map((command, i) => (
          <p key={command} className={i ? 'boot-prompt' : ''}>
            <b>{i ? '~' : `~/${topics[topics.length - 1].id}`} $</b> <span data-command={command} />
            {i > 0 && <i className="boot-cursor" />}
          </p>
        ))}
      </div>
      <Icon name="folder" />
    </div>
  </div>
);

export default Boot;

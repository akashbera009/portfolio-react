import { Browser, Output, Reveal, TitleBar } from '../Window';

export const REQUEST = 'Jaipur to Goa on Friday morning, under ₹6,000';

const UNDERSTOOD = ['Jaipur to Goa', 'Friday', 'Morning', 'Under ₹6,000'];
const RESULTS = [
  ['06:10 to 08:00', '1 h 50 m', '₹5,200'],
  ['07:30 to 09:15', '1 h 45 m', '₹5,640'],
  ['09:05 to 11:10', '2 h 05 m', '₹4,850'],
];

export const TravelAssistant = () => (
  <Browser title="Travel assistant">
    <div className="chat">
      <div className="chat-ask" data-story="ask" />
      <div className="chat-chips">
        {UNDERSTOOD.map((text) => (
          <span key={text} data-story="chip">
            {text}
          </span>
        ))}
      </div>
      <div>
        {RESULTS.map(([time, length, price]) => (
          <div key={time} className="flight" data-story="result">
            <b>{time}</b>
            <span>{length}</span>
            <b>{price}</b>
          </div>
        ))}
      </div>
      <p className="chat-summary" data-story="summary">
        3 morning flights. Cheapest ₹4,850. Fastest 1 h 45 m.
      </p>
    </div>
  </Browser>
);

export const NotoSummary = () => (
  <Browser title="Noto">
    <div className="notes">
      <div>
        <h4>Physics, lecture 6</h4>
        <p>
          Water in a pipe speeds up where the pipe narrows. The same amount has to pass every second, so a
          smaller opening means a higher speed.
        </p>
        <p>Where the speed goes up, the pressure goes down. This is why a shower curtain is pulled inwards.</p>
      </div>
      <div className="notes-ai">
        <Reveal>
          <small>Pegasus-XSum shortens it</small>
          <p>Narrow pipe, faster water, lower pressure.</p>
        </Reveal>
        <Reveal order={5}>
          <small>Flan-T5-Large rewrites it</small>
          <p className="notes-final">When a pipe narrows, water moves faster and its pressure drops.</p>
        </Reveal>
      </div>
    </div>
  </Browser>
);

export const ToolLoop = () => (
  <div className="shell">
    <TitleBar title="agent.py" />
    <Output
      title="$ python agent.py"
      rows={[
        ['you', 'Will it rain in Jaipur tomorrow?', 'name'],
        ['model', 'call  get_weather(city="Jaipur")', 'number'],
        ['tool', 'clear sky, 24 degrees', 'string'],
        ['model', 'No rain expected. Clear and 24 degrees.', 'number'],
        ['', '# Loop written by hand, sample weather data', 'comment'],
      ]}
    />
  </div>
);

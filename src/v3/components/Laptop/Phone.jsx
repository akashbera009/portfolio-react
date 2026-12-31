// The phone beside the code in the Mobile topic. One app per mobile project.
import logo from '../../assets/totalghar-logo.png';

const DRESS = 'M23 10l3 5h8l3-5 4 2-3 14 8 32H14l8-32-3-14z';
const SHIRT = 'M20 12l6 3h8l6-3 11 9-6 8-4-3v32H19V26l-4 3-6-8z';
const CLOTHES = [
  ['Sundress', DRESS, '#f6d9c4', '#c8553d'],
  ['Linen shirt', SHIRT, '#cfe3e6', '#2f6f7e'],
  ['Beach top', SHIRT, '#efe3b6', '#b98a1c'],
  ['Maxi dress', DRESS, '#dcd3ea', '#5d4a86'],
];

const TotalGhar = () => (
  <div className="app deck-item app-totalghar">
    <div className="app-top">
      <img src={logo} alt="" />
    </div>
    <div className="wall">
      {Array.from({ length: 48 }, (_, i) => (
        <i key={i} data-story="brick" />
      ))}
    </div>
    <div className="buy">
      <b>Red clay bricks</b>
      <span className="buy-count" data-story="count" />
      <div className="buy-slider">
        <i data-story="slider" />
      </div>
      <span>
        ₹8 each. Total <b data-story="total" />
      </span>
      <div className="app-button" data-story="order-button">
        Place order
      </div>
    </div>
    <div className="placed" data-story="placed">
      <svg viewBox="0 0 40 40" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="20" cy="20" r="17" />
        <path d="M12 21l6 6 11-13" />
      </svg>
      <span>Order placed</span>
      <span>500 bricks</span>
    </div>
  </div>
);

const Wanderobe = () => (
  <div className="app deck-item app-wanderobe">
    <div className="app-top">Wanderobe</div>
    <div className="occasions">
      <span>Beach</span>
      <span>Dinner</span>
      <span>Wedding</span>
    </div>
    <div className="clothes">
      {CLOTHES.map(([name, shape, back, colour]) => (
        <div key={name}>
          <svg viewBox="0 0 60 66">
            <path fill={back} d="M0 0h60v66H0z" />
            <path fill={colour} d={shape} />
          </svg>
          {name}
        </div>
      ))}
    </div>
    <div className="app-button">Deliver to my hotel</div>
  </div>
);

const ThousandGreens = () => (
  <div className="app deck-item app-greens">
    <div className="app-top">Thousand Greens</div>
    <svg viewBox="0 0 100 92">
      <path fill="#2f7d4f" d="M0 0h100v92H0z" />
      <path fill="#56a86c" d="M20 92C10 60 46 58 42 36 40 18 66 8 80 20c14 13-2 26-10 34-9 10 2 24-8 38z" />
      <ellipse cx="70" cy="28" rx="15" ry="10" fill="#8fd694" />
      <ellipse cx="30" cy="38" rx="8" ry="5" fill="#efdfae" />
      <ellipse cx="80" cy="54" rx="9" ry="5" fill="#efdfae" />
      <path stroke="#fff" strokeWidth="1.6" d="M70 29V10" />
      <path fill="#ffc400" d="M70 10l12 4-12 4z" />
    </svg>
    <div className="game">
      <b>Saturday game</b>
      <span>7:30 in the morning</span>
      <span>4 players</span>
    </div>
    <div className="app-button">Request a game</div>
  </div>
);

const Phone = () => (
  <div className="phone" data-el="phone">
    <div className="phone-body">
      <TotalGhar />
      <Wanderobe />
      <ThousandGreens />
    </div>
  </div>
);

export default Phone;

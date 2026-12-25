import logo from '../../../assets/totalghar-logo.png';
import { Browser, Reveal } from '../Window';

const ORDERS = [
  ['#1042', '500 red clay bricks', '₹4,000', 'New'],
  ['#1041', 'Wash basin, white', '₹2,350', 'Packed'],
  ['#1040', 'Cement, 20 bags', '₹7,800', 'On the way'],
  ['#1039', 'Wall paint, 10 litres', '₹3,120', 'Delivered'],
];

const FLIGHTS = [
  ['09:05 to 11:10', '2 h 05 m', '₹4,850'],
  ['06:10 to 08:00', '1 h 50 m', '₹5,200'],
  ['07:30 to 09:15', '1 h 45 m', '₹5,640'],
];

// 6 rows of 3 + aisle + 3
const CHEAP_SEATS = new Set([14, 16, 18, 21, 23, 26, 28, 29, 32, 34, 37, 39]);
const BEST_SEAT = 30;
const seatClass = (i) => {
  if (i % 7 === 3) return 'aisle';
  if (i === BEST_SEAT) return 'best';
  return CHEAP_SEATS.has(i) ? 'cheap' : '';
};

export const TotalGharAdmin = () => (
  <Browser title="TotalGhar admin">
    <div className="admin">
      <div className="admin-menu">
        <img src={logo} alt="" />
        <b>Orders</b>
        <span>Products</span>
        <span>Homepage</span>
        <span>Coupons</span>
        <span>Reports</span>
      </div>
      <div className="admin-main">
        <h4>Orders</h4>
        {ORDERS.map(([id, item, price, status], i) => (
          <div key={id} className={`order-row ${i ? '' : 'is-new'}`} data-story={i ? undefined : 'new-order'}>
            <span>{id}</span>
            <span>{item}</span>
            <span>{price}</span>
            <em>{status}</em>
          </div>
        ))}
        <div className="toast" data-story="toast">
          New order: 500 bricks
        </div>
      </div>
    </div>
  </Browser>
);

export const ZuummFlights = () => (
  <Browser title="Flights, Jaipur to Goa">
    <div className="flights">
      <div>
        <h4>3 flights</h4>
        <div className="pills">
          <span>Price</span>
          <span>Departure</span>
          <span>Arrival</span>
        </div>
        {FLIGHTS.map(([time, length, price], i) => (
          <Reveal key={time} order={i}>
            <div className="flight">
              <b>{time}</b>
              <span>{length}</span>
              <b>{price}</b>
            </div>
          </Reveal>
        ))}
      </div>
      <div>
        <h4>Seats under ₹300</h4>
        <div className="seats">
          {Array.from({ length: 42 }, (_, i) => (
            <i key={i} className={seatClass(i)} />
          ))}
        </div>
        <Reveal order={4}>
          <p>
            <b>Cheapest seat picked</b>, 5C at ₹150
          </p>
        </Reveal>
      </div>
    </div>
  </Browser>
);

export const LoveyaEditor = () => (
  <Browser title="Story editor">
    <div className="story">
      <div className="pills story-tools">
        <span>Bold</span>
        <span>Heading</span>
        <span>Image</span>
        <span>Video</span>
      </div>
      <Reveal>
        <h4>The mango stall that never closes</h4>
      </Reveal>
      <Reveal order={1}>
        <p>By six in the morning the first crates are open and the queue has reached the corner.</p>
      </Reveal>
      <Reveal order={2}>
        <svg className="story-video" viewBox="0 0 400 130" preserveAspectRatio="xMidYMid slice">
          <path fill="#f6c667" d="M0 0h400v130H0z" />
          <path fill="#7a3b1d" d="M0 92h400v38H0z" />
          <g fill="#e2571b">
            <ellipse cx="80" cy="88" rx="24" ry="18" />
            <ellipse cx="124" cy="90" rx="24" ry="18" />
            <ellipse cx="290" cy="88" rx="24" ry="18" />
            <ellipse cx="334" cy="90" rx="24" ry="18" />
          </g>
          <g fill="#f29a2e">
            <ellipse cx="102" cy="74" rx="24" ry="18" />
            <ellipse cx="312" cy="74" rx="24" ry="18" />
          </g>
          <circle cx="200" cy="62" r="25" fill="#1c1a19" />
          <path fill="#fff" d="M192 49v26l21-13z" />
        </svg>
      </Reveal>
      <Reveal order={3}>
        <p>Then the text carries on below the video.</p>
      </Reveal>
    </div>
  </Browser>
);

import { Editor, Output } from '../Window';

const PLACE_ORDER = `def place_order(cart, customer):
    with transaction.atomic():
        order = save_order(cart, customer)
        reserve_stock(order)

        # Alert the store only once it is saved
        transaction.on_commit(
            lambda: alert_store(order)
        )
    return order`;

const START_PAYMENT = `def start_payment(booking):
    quote = booking.hotel_quote

    # Never charge for an old price
    if has_expired(quote):
        raise QuoteExpired(
            "Please search again"
        )
    return charge(booking)`;

const GAME_TEST = `test('a full game takes no more players', () => {
  const game = { players: 4, limit: 4 }

  expect(canJoin(game)).toBe(false)
})`;

const LOG = [
  ['', '$ store logs', 'comment'],
  ['order 1042', '500 bricks   ₹4,000'],
  ['saved', 'order 1042', 'string'],
  ['reserved', '500 bricks', 'string'],
  ['alert sent', 'admin panel', 'number'],
];

export const TotalGharOrders = () => (
  <Editor
    files={['store', ' orders.py', ' pricing.py', ' payments.py', ' alerts.py', 'tests']}
    open="orders.py"
    code={PLACE_ORDER}
    comment="hash"
  >
    <pre className="code output">
      {LOG.map(([label, text, tone]) => (
        <div key={text} data-story="log">
          {label && <span className={`output-label tone-${tone ?? 'plain'}`}>{label}</span>}
          <span className={label ? '' : `code-${tone}`}>{text}</span>
        </div>
      ))}
    </pre>
  </Editor>
);

export const ZuummPayments = () => (
  <Editor
    files={['hotels', ' quotes.py', ' payments.py', 'tours', ' models.py', ' requests.py', 'tests']}
    open="payments.py"
    code={START_PAYMENT}
    comment="hash"
  >
    <Output
      title="$ hotel payment"
      rows={[
        ['price set', '40 minutes ago'],
        ['expired', 'payment stopped', 'number'],
        ['traveller', 'asked to search again', 'string'],
      ]}
    />
  </Editor>
);

export const GameRules = () => (
  <Editor files={['rules', ' game.js', ' game.test.js', 'data', 'api']} open="game.test.js" code={GAME_TEST}>
    <Output
      title="$ jest"
      rows={[
        ['pass', 'a member can ask for a game', 'ok'],
        ['pass', 'a full game takes no more players', 'ok'],
        ['pass', 'a past date is refused', 'ok'],
        ['pass', 'the request is saved in PostgreSQL', 'ok'],
      ]}
    />
  </Editor>
);

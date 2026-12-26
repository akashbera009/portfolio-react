// The picture of each project, in the small window of its folder and on the open page.
// Two are screenshots; the other two are drawn, with sample content.
import water from '../../assets/water-saver.webp';
import yuktiverse from '../../assets/yuktiverse.webp';

const SHOTS = {
  water: { src: water, alt: 'Water usage dashboard' },
  yuktiverse: { src: yuktiverse, alt: 'YuktiVerse home page' },
};
const TASKS = [
  { text: 'Read about search over documents', done: true },
  { text: 'Write the test questions', done: true },
  { text: 'Compare two results', done: false },
];
const STOCK = [
  { label: 'Available', filled: 7, kind: '' },
  { label: 'Reserved by an order', filled: 3, kind: 'is-reserved' },
];

function Picture({ name }) {
  if (SHOTS[name]) {
    return (
      <span className="picture">
        <img src={SHOTS[name].src} alt={SHOTS[name].alt} loading="lazy" />
      </span>
    );
  }
  return (
    <span className="picture is-drawn" aria-hidden="true">
      {name === 'meridian' ? (
        <>
          <b>Tonight</b>
          {TASKS.map(({ text, done }) => (
            <span key={text} className={`picture-task ${done ? 'is-done' : ''}`}>
              {text}
            </span>
          ))}
        </>
      ) : (
        STOCK.map(({ label, filled, kind }) => (
          <span key={label} className={`picture-stock ${kind}`}>
            <b>{label}</b>
            <span>
              {Array.from({ length: 10 }, (_, i) => (
                <i key={i} className={i < filled ? 'is-filled' : ''} />
              ))}
            </span>
          </span>
        ))
      )}
    </span>
  );
}

export default Picture;

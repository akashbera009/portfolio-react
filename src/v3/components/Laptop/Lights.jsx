// One layer per colour, see .light in v3Root.css.
const Lights = () => (
  <>
    {Array.from({ length: 5 }, (_, i) => (
      <i key={i} className={`light light-${i}`} />
    ))}
  </>
);

export default Lights;

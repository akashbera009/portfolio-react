// The sides of a flat metal part with two rounded corners, so the lid and the
// base have real thickness. A corner is a few narrow strips, each turned a bit
// further and shaded a bit darker. Sizes come from --depth, --radius and --thick.
const STRIPS = [9, 27, 45, 63, 81]; // degrees; 18 apart, matching --strip in laptop.css

const Slab = ({ className, left, right }) => (
  <div className={`slab ${className}`}>
    <div className="slab-face slab-left">{left}</div>
    <div className="slab-face slab-right">{right}</div>
    {STRIPS.flatMap((angle) =>
      [-1, 1].map((side) => (
        <div
          key={side * angle}
          className={`slab-face slab-corner ${side < 0 ? 'at-left' : 'at-right'}`}
          style={{ '--angle': `${side * angle}deg`, '--turned': angle / 90 }}
        />
      ))
    )}
    <div className="slab-face slab-front" />
  </div>
);

export default Slab;

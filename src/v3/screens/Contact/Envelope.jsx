// The black envelope, drawn in three parts so the letter can be between them: the back
// with the lining, the flap, and the front with the pocket. envelopeMoves.js moves them.
import { forwardRef } from 'react';
import { contact } from '../../data/contact';
import { profile } from '../../data/profile';

// The same sizes are in letter.css
export const WIDTH = 680;
export const HEIGHT = 264;
const FLAP = 112;
const POCKET = 71; // from the top of the envelope to the top of the pocket

const right = (x) => WIDTH - x;
const FLAP_SHAPE = `M3 0H${right(3)}L${right(50)} ${FLAP - 24}Q${right(58)} ${FLAP} ${right(86)} ${FLAP}H86Q58 ${FLAP} 50 ${FLAP - 24}Z`;
const LEFT_SHAPE = `M0 0C50 24 112 34 126 95V${HEIGHT}H0Z`;
const RIGHT_SHAPE = `M${WIDTH} 0C${right(50)} 24 ${right(112)} 34 ${right(126)} 95V${HEIGHT}H${WIDTH}Z`;
const POCKET_SHAPE = `M2 ${HEIGHT}L70 ${POCKET + 22}Q77 ${POCKET} 104 ${POCKET}H${right(104)}Q${right(77)} ${POCKET} ${right(70)} ${POCKET + 22}L${right(2)} ${HEIGHT}Z`;

const Sheet = ({ d, fill = 'url(#envelope-paper)' }) => (
  <path d={d} fill={fill} stroke="#77777f" strokeWidth="1.2" strokeLinejoin="round" />
);

const Lining = ({ id, angle }) => (
  <pattern id={id} width="15" height="20" patternUnits="userSpaceOnUse" patternTransform={`rotate(${angle})`}>
    <rect width="15" height="20" fill="#111112" />
    <rect x="5" width="1.7" height="20" fill="var(--accent)" />
  </pattern>
);

export const EnvelopeBack = () => (
  <svg className="envelope-back" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true">
    <defs>
      <linearGradient id="envelope-paper" x1="0" y1="0" x2=".35" y2="1">
        <stop stopColor="#434348" />
        <stop offset=".45" stopColor="#323237" />
        <stop offset="1" stopColor="#262629" />
      </linearGradient>
      <Lining id="envelope-lining" angle={-45} />
      {/* The open flap is drawn upside down, so its lines lean the other way */}
      <Lining id="envelope-lining-flap" angle={45} />
    </defs>
    <rect x="2" width={WIDTH - 4} height={HEIGHT - 2} rx="4" fill="url(#envelope-lining)" />
  </svg>
);

// Two sides: the lining shows while it is open, the print once it is closed
export const EnvelopeFlap = forwardRef(function EnvelopeFlap(_props, ref) {
  return (
    <div ref={ref} className="envelope-flap" aria-hidden="true">
      <div>
        <svg viewBox={`0 0 ${WIDTH} ${FLAP}`}>
          <g transform={`matrix(1 0 0 -1 0 ${FLAP})`}>
            <Sheet d={FLAP_SHAPE} fill="url(#envelope-lining-flap)" />
          </g>
        </svg>
      </div>
      <div className="is-outside">
        <svg viewBox={`0 0 ${WIDTH} ${FLAP}`} textAnchor="end">
          <Sheet d={FLAP_SHAPE} />
          <text x={right(92)} y="48" fontSize="30" fontWeight="700" fill="var(--accent-text)">
            {profile.name}
          </text>
          <text x={right(92)} y="76" fontSize="18" fill="#c9c8ce">
            {contact.envelope.flap}
          </text>
        </svg>
      </div>
    </div>
  );
});

export const EnvelopeFront = () => (
  <svg className="envelope-front" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true">
    <Sheet d={LEFT_SHAPE} />
    <Sheet d={RIGHT_SHAPE} />
    <Sheet d={POCKET_SHAPE} />
    <g className="envelope-print" fontSize="16" fill="#b9b8bf">
      <text x="34" y={HEIGHT - 24}>
        {contact.envelope.role}
      </text>
      <text x={right(34)} y={HEIGHT - 24} textAnchor="end">
        {profile.email}
      </text>
    </g>
  </svg>
);

// ChipBoard — central "Powered By" microchip with skill chips arranged in a
// ring around it, connected by SVG paths with animated current pulses (per
// PLAN_V2.md 4b, modeled after the Next.js "Powered By" reference).
//
// Implementation:
// - Single SVG covers the whole board (fixed viewBox so coordinates are
//   easy to reason about and the layout scales responsively).
// - Central chip is an SVG group: rect body + pin ticks on all four sides +
//   inline label.
// - Skill chips are SVG foreignObjects holding HTML — keeps icons + names
//   styleable with regular CSS while staying in SVG coordinate space.
// - Connector paths use an L-shape (horizontal-then-vertical or vice-versa)
//   for a circuit-board feel, with stroke-dasharray + animated dashoffset
//   for the "current" pulse. Colors cycle through theme accents.

import React from 'react';
import { Tools_Languages_Data } from '../../../shared/assets/Data/Tools_Languages_Data';
import './chipBoard.css';

const W = 760;
const H = 560;
const CX = W / 2;
const CY = H / 2;
const RING_RX = 300; // horizontal ring radius
const RING_RY = 200; // vertical ring radius

const CHIP_W = 180;
const CHIP_H = 90;
const CHIP_LEFT = CX - CHIP_W / 2;
const CHIP_TOP = CY - CHIP_H / 2;
const CHIP_RIGHT = CHIP_LEFT + CHIP_W;
const CHIP_BOTTOM = CHIP_TOP + CHIP_H;

const SKILL_W = 150;
const SKILL_H = 54;

const PATH_COLORS = ['#4493f8', '#bb86fc', '#5eead4', '#f59e0b'];

// Distribute N points evenly around an ellipse, starting from top
function ringPoint(i, total) {
  const angle = (i / total) * Math.PI * 2 - Math.PI / 2;
  return {
    x: CX + RING_RX * Math.cos(angle),
    y: CY + RING_RY * Math.sin(angle),
  };
}

// Pick a pin point on the chip perimeter facing the skill (so paths emerge
// from the side closest to the destination).
function chipPinFor(p) {
  const dx = p.x - CX;
  const dy = p.y - CY;
  if (Math.abs(dx) > Math.abs(dy)) {
    // emerge from left or right side
    return { x: dx > 0 ? CHIP_RIGHT : CHIP_LEFT, y: CY };
  }
  // emerge from top or bottom
  return { x: CX, y: dy > 0 ? CHIP_BOTTOM : CHIP_TOP };
}

// L-shaped path from chip pin to skill chip — circuit-board feel.
function buildPath(start, end) {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  // If we exited left/right of the chip, go horizontal first then vertical.
  // If we exited top/bottom, go vertical first then horizontal.
  const exitedHorizontally = start.y === CY;
  if (exitedHorizontally) {
    const midX = (start.x + end.x) / 2;
    return `M ${start.x} ${start.y} L ${midX} ${start.y} L ${midX} ${end.y} L ${end.x} ${end.y}`;
  }
  const midY = (start.y + end.y) / 2;
  return `M ${start.x} ${start.y} L ${start.x} ${midY} L ${end.x} ${midY} L ${end.x} ${end.y}`;
}

const allTools = Tools_Languages_Data
  .filter((t) => t.isActive)
  .sort((a, b) => b.priorty - a.priorty)
  .slice(0, 10);

function ChipBoard() {
  const points = allTools.map((tool, i) => {
    const dest = ringPoint(i, allTools.length);
    const pin = chipPinFor(dest);
    return {
      ...tool,
      ...dest,
      pin,
      color: PATH_COLORS[i % PATH_COLORS.length],
    };
  });

  return (
    <div className="chip-board">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="chip-board-svg"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label="Skills connected to a central chip"
      >
        <defs>
          <linearGradient id="chipBodyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2a313c" />
            <stop offset="100%" stopColor="#0f141a" />
          </linearGradient>
          <filter id="chipBoardGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Static traces (dim base lines) so the path is visible even when
            the pulse is off-screen */}
        {points.map((p, i) => (
          <path
            key={`trace-${i}`}
            d={buildPath(p.pin, { x: p.x, y: p.y })}
            stroke="rgba(255,255,255,0.07)"
            strokeWidth="1.2"
            fill="none"
          />
        ))}

        {/* Animated current pulses */}
        {points.map((p, i) => (
          <path
            key={`pulse-${i}`}
            d={buildPath(p.pin, { x: p.x, y: p.y })}
            stroke={p.color}
            strokeWidth="1.6"
            fill="none"
            className="chip-pulse"
            style={{
              filter: 'url(#chipBoardGlow)',
              animationDelay: `${(i * 0.3).toFixed(2)}s`,
              animationDuration: `${3.5 + (i % 3) * 0.6}s`,
            }}
          />
        ))}

        {/* Pin endpoints — small dot where the path touches the skill chip */}
        {points.map((p, i) => (
          <circle
            key={`end-${i}`}
            cx={p.x}
            cy={p.y}
            r="2.5"
            fill={p.color}
            opacity="0.7"
          />
        ))}

        {/* Central chip */}
        <g className="central-chip">
          {/* Pin ticks */}
          {Array.from({ length: 7 }).map((_, i) => {
            const px = CHIP_LEFT + (CHIP_W / 8) * (i + 1);
            return (
              <g key={`pin-v-${i}`}>
                <rect x={px - 2.5} y={CHIP_TOP - 7} width="5" height="7" fill="#8b95a5" rx="1" />
                <rect x={px - 2.5} y={CHIP_BOTTOM} width="5" height="7" fill="#8b95a5" rx="1" />
              </g>
            );
          })}
          {Array.from({ length: 3 }).map((_, i) => {
            const py = CHIP_TOP + (CHIP_H / 4) * (i + 1);
            return (
              <g key={`pin-h-${i}`}>
                <rect x={CHIP_LEFT - 7} y={py - 2.5} width="7" height="5" fill="#8b95a5" rx="1" />
                <rect x={CHIP_RIGHT} y={py - 2.5} width="7" height="5" fill="#8b95a5" rx="1" />
              </g>
            );
          })}
          {/* Chip body */}
          <rect
            x={CHIP_LEFT}
            y={CHIP_TOP}
            width={CHIP_W}
            height={CHIP_H}
            rx="12"
            ry="12"
            fill="url(#chipBodyGradient)"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
          />
          {/* Inset highlight line */}
          <rect
            x={CHIP_LEFT + 1}
            y={CHIP_TOP + 1}
            width={CHIP_W - 2}
            height={CHIP_H - 2}
            rx="11"
            ry="11"
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1"
          />
          <text
            x={CX}
            y={CY}
            textAnchor="middle"
            dominantBaseline="central"
            fill="#cdd6e0"
            fontSize="22"
            fontWeight="600"
            letterSpacing="1"
            fontFamily="system-ui, -apple-system, Segoe UI, Roboto"
          >
            Powered By
          </text>
        </g>

        {/* Skill chips as foreignObjects */}
        {points.map((p, i) => (
          <foreignObject
            key={`chip-${i}`}
            x={p.x - SKILL_W / 2}
            y={p.y - SKILL_H / 2}
            width={SKILL_W}
            height={SKILL_H}
          >
            <div
              className="skill-chip"
              style={{ '--skill-chip-accent': p.color }}
            >
              <span className="skill-chip-icon">{p.icon}</span>
              <span className="skill-chip-name">{p.name}</span>
            </div>
          </foreignObject>
        ))}
      </svg>
    </div>
  );
}

export default ChipBoard;

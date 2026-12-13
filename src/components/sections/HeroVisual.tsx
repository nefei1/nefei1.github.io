import { motion, useReducedMotion } from "motion/react";

const orbit = [
  { cx: 190, cy: 166, r: 118, rotate: -28 },
  { cx: 190, cy: 166, r: 84, rotate: 34 },
  { cx: 190, cy: 166, r: 48, rotate: -12 },
];

export default function HeroVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="hero-visual">
      <svg viewBox="0 0 380 340" role="img" aria-labelledby="hero-visual-title">
        <title id="hero-visual-title">Connected layers of a software system</title>
        <defs>
          <radialGradient id="core-fill">
            <stop offset="0" stopColor="#dce5ff" />
            <stop offset=".34" stopColor="#9ab0ff" />
            <stop offset="1" stopColor="#344c82" />
          </radialGradient>
          <linearGradient id="orbit-stroke" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#b8c8ff" stopOpacity=".88" />
            <stop offset="1" stopColor="#6b82c4" stopOpacity=".08" />
          </linearGradient>
        </defs>
        <g className="hero-grid">
          {Array.from({ length: 9 }, (_, index) => (
            <path
              key={index}
              d={index % 2 ? "M" + (index * 45 + 8) + " 0v340" : "M0 " + index * 42 + "h380"}
            />
          ))}
        </g>
        {orbit.map((item, index) => (
          <motion.ellipse
            key={item.r}
            cx={item.cx}
            cy={item.cy}
            rx={item.r * 1.42}
            ry={item.r * 0.62}
            transform={"rotate(" + item.rotate + " 190 166)"}
            fill="none"
            stroke="url(#orbit-stroke)"
            strokeWidth={index === 0 ? 1.2 : 1}
            strokeDasharray={index === 1 ? "3 8" : "none"}
            animate={reduceMotion ? undefined : { rotate: [0, index % 2 ? -360 : 360] }}
            transition={{ duration: 52 + index * 16, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "190px 166px" }}
          />
        ))}
        <motion.circle
          cx="190"
          cy="166"
          r="37"
          fill="url(#core-fill)"
          animate={reduceMotion ? undefined : { scale: [1, 1.055, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <circle cx="190" cy="166" r="52" fill="none" stroke="#a9bcff" strokeOpacity=".22" />
        <g className="hero-nodes">
          <circle cx="57" cy="118" r="4" />
          <circle cx="308" cy="79" r="4" />
          <circle cx="287" cy="265" r="4" />
          <circle cx="92" cy="278" r="3" />
        </g>
        <g className="hero-labels">
          <text x="20" y="34">
            APPLICATION
          </text>
          <text x="250" y="314">
            FOUNDATION
          </text>
          <text x="22" y="318">
            01 — 03
          </text>
        </g>
      </svg>
      <div className="visual-caption">
        <span className="status-dot" />
        <span>From interface to system</span>
      </div>
    </div>
  );
}

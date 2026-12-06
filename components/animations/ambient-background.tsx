/**
 * Fixed full-page ambient background: slow-drifting aurora orbs, floating
 * particle dust, and a faint grid. Pure CSS animations (transform/opacity
 * only) defined in globals.css — cheap, reduced-motion aware, and simplified
 * on mobile (particles and extra orbs are hidden).
 */

import { SeasonalFall } from "@/components/animations/seasonal-fall";

// Deterministic particle field (no Math.random — keeps SSR/CSR identical).
const PARTICLES = [
  { top: "12%", left: "8%", size: 3, delay: 0, duration: 7 },
  { top: "22%", left: "28%", size: 2, delay: 1.4, duration: 9 },
  { top: "9%", left: "55%", size: 2, delay: 2.8, duration: 8 },
  { top: "18%", left: "78%", size: 3, delay: 0.8, duration: 10 },
  { top: "34%", left: "90%", size: 2, delay: 3.4, duration: 7 },
  { top: "42%", left: "12%", size: 2, delay: 2.1, duration: 11 },
  { top: "50%", left: "45%", size: 3, delay: 4.2, duration: 8 },
  { top: "58%", left: "70%", size: 2, delay: 1.1, duration: 9 },
  { top: "66%", left: "22%", size: 3, delay: 3.0, duration: 10 },
  { top: "72%", left: "85%", size: 2, delay: 0.5, duration: 7 },
  { top: "80%", left: "40%", size: 2, delay: 2.5, duration: 9 },
  { top: "86%", left: "62%", size: 3, delay: 4.8, duration: 8 },
  { top: "30%", left: "60%", size: 2, delay: 5.5, duration: 11 },
  { top: "76%", left: "6%", size: 2, delay: 1.9, duration: 10 },
] as const;

// Occasional shooting stars (desktop only); long staggered cycles keep them rare.
const STARS = [
  { top: "12%", left: "68%", delay: 2, duration: 21 },
  { top: "7%", left: "32%", delay: 9, duration: 27 },
  { top: "24%", left: "86%", delay: 17, duration: 24 },
] as const;

// Fixed twinkling star sparkles (4-point), deterministic positions.
const SPARKLES = [
  { top: "8%", left: "16%", size: 14, delay: 0, duration: 4.5 },
  { top: "15%", left: "42%", size: 10, delay: 1.2, duration: 5.5 },
  { top: "6%", left: "62%", size: 12, delay: 2.4, duration: 4 },
  { top: "20%", left: "90%", size: 10, delay: 0.8, duration: 6 },
  { top: "38%", left: "6%", size: 12, delay: 3.1, duration: 5 },
  { top: "47%", left: "80%", size: 14, delay: 1.8, duration: 4.8 },
  { top: "63%", left: "14%", size: 10, delay: 2.7, duration: 5.6 },
  { top: "74%", left: "68%", size: 12, delay: 0.4, duration: 4.4 },
  { top: "88%", left: "30%", size: 10, delay: 3.6, duration: 5.2 },
] as const;

function Sparkle({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden>
      {/* 4-point star: slim diamond rays */}
      <path d="M12 0 C12.8 7.2 16.8 11.2 24 12 C16.8 12.8 12.8 16.8 12 24 C11.2 16.8 7.2 12.8 0 12 C7.2 11.2 11.2 7.2 12 0 Z" />
    </svg>
  );
}

// Taurus constellation: a simplified real star map — the Hyades "V" face,
// Aldebaran (the bright one), the horn tips and the body stars. Lines draw
// themselves in on load via the pathLength trick.
//
// It lives in the bottom-right margin, and only from xl up. This whole layer
// is fixed, so anywhere inside the centred content column it would shadow the
// reader down the entire page; narrower viewports have no margin to spare.
const TAURUS_STARS = [
  { x: 170, y: 12, r: 2.4 }, // β Tau (Elnath), upper horn tip
  { x: 122, y: 46, r: 1.9 }, // ε Tau
  { x: 106, y: 58, r: 1.7 }, // δ Tau
  { x: 95, y: 68, r: 2.1 }, // γ Tau, vertex of the V
  { x: 113, y: 88, r: 3.4, bright: true }, // α Tau (Aldebaran)
  { x: 176, y: 122, r: 2.3 }, // ζ Tau, lower horn tip
  { x: 56, y: 90, r: 1.9 }, // λ Tau
  { x: 20, y: 82, r: 1.7 }, // ξ Tau
] as const;

const TAURUS_LINES = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [3, 6],
  [6, 7],
] as const;

function TaurusConstellation() {
  return (
    <div className="constellation absolute right-5 bottom-8 hidden w-32 text-accent xl:block 2xl:w-40">
      <svg viewBox="0 0 200 160" aria-hidden>
        {TAURUS_LINES.map(([a, b], i) => (
          <line
            key={i}
            x1={TAURUS_STARS[a].x}
            y1={TAURUS_STARS[a].y}
            x2={TAURUS_STARS[b].x}
            y2={TAURUS_STARS[b].y}
            pathLength={1}
            className="constellation-line"
            style={{ animationDelay: `${0.5 + i * 0.35}s` }}
          />
        ))}
        {TAURUS_STARS.map((s, i) => (
          <circle
            key={i}
            cx={s.x}
            cy={s.y}
            r={s.r}
            className={
              "bright" in s && s.bright
                ? "constellation-star constellation-bright"
                : "constellation-star"
            }
            style={{ animationDelay: `${i * 0.6}s` }}
          />
        ))}
        <text x="96" y="150" textAnchor="middle" className="constellation-label">
          TAURUS
        </text>
      </svg>
    </div>
  );
}

function Moon() {
  return (
    <div className="moon absolute top-[7%] right-[6%] sm:top-[9%] sm:right-[8%]">
      <svg viewBox="0 0 100 100" className="h-14 w-14 sm:h-20 sm:w-20" aria-hidden>
        <defs>
          <mask id="moon-crescent">
            <circle cx="50" cy="50" r="38" fill="white" />
            <circle cx="66" cy="38" r="34" fill="black" />
          </mask>
          <radialGradient id="moon-fill" cx="35%" cy="35%" r="80%">
            <stop offset="0%" stopColor="#f3effc" />
            <stop offset="100%" stopColor="#c9bcf2" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="38" fill="url(#moon-fill)" mask="url(#moon-crescent)" />
      </svg>
    </div>
  );
}

export function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Slow-rotating aurora sweep */}
      <div className="aurora" />

      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />
      <div className="orb orb-4" />

      {/* Shooting stars (desktop only) */}
      <div className="hidden md:block">
        {STARS.map((s, i) => (
          <span
            key={i}
            className="shooting-star"
            style={{
              top: s.top,
              left: s.left,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Celestial layer: crescent moon, Taurus constellation, star sparkles */}
      <div className="celestial">
        <Moon />
        <TaurusConstellation />
        {SPARKLES.map((s, i) => (
          <span
            key={i}
            className={`star-sparkle ${i % 3 === 0 ? "text-accent-2" : "text-accent"}`}
            style={{
              top: s.top,
              left: s.left,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            }}
          >
            <Sparkle size={s.size} />
          </span>
        ))}
      </div>

      {/* Seasonal layer: snow in winter, tumbling leaves in autumn */}
      <SeasonalFall />

      {/* Floating particle dust (desktop only) */}
      <div className="hidden sm:block">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="particle"
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Faint grid overlay for depth */}
      <div
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(var(--line-strong) 1px, transparent 1px), linear-gradient(90deg, var(--line-strong) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 90% 70% at 50% 30%, black 40%, transparent 100%)",
        }}
      />
    </div>
  );
}

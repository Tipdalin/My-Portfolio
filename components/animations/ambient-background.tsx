/**
 * Fixed full-page ambient background.
 *
 * What renders is the zodiac layer — the Taurus star chart at three sizes,
 * the Taurus glyph scattered across the page, and twinkling stars behind
 * both — over the press-room marks and the animal parade. Pure CSS
 * animations on transform/opacity only: cheap, reduced-motion aware, and
 * thinned out on narrow screens.
 */

import { AnimalParade } from "@/components/animations/animal-parade";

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

interface ConstellationProps {
  /** Placement and size utilities for this copy of the chart. */
  className: string;
  /** Seconds added to every draw and twinkle, so no two charts pulse
   *  together. */
  delay?: number;
  /** Drift period. Varied per copy for the same reason. */
  float?: number;
  /** Only the main chart is captioned; three TAURUS labels is a list. */
  label?: boolean;
}

function TaurusConstellation({
  className,
  delay = 0,
  float = 18,
  label = false,
}: ConstellationProps) {
  return (
    <div
      className={`constellation absolute text-accent ${className}`}
      style={{ animationDuration: `${float}s` }}
    >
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
            style={{ animationDelay: `${delay + 0.5 + i * 0.35}s` }}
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
            style={{ animationDelay: `${delay + i * 0.6}s` }}
          />
        ))}
        {label && (
          <text x="96" y="150" textAnchor="middle" className="constellation-label">
            TAURUS
          </text>
        )}
      </svg>
    </div>
  );
}

/**
 * The Taurus glyph — the zodiac sign itself: horns over a ring. Stroked in
 * the accent colour and left open, so at background sizes it still reads as
 * the symbol rather than filling in to a blob.
 */
function TaurusGlyph() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden>
      <path
        d="M22 30 C22 56, 78 56, 78 30"
        fill="none"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <circle cx="50" cy="68" r="20" fill="none" stroke="currentColor" strokeWidth="7" />
    </svg>
  );
}

// Scattered glyphs. Each carries its own motion, duration and delay, so no two
// are ever at the same point in their cycle; `show` holds the smaller ones
// back until there is room for them.
const GLYPHS = [
  {
    className: "top-[18%] left-[16%] w-9",
    motion: "zodiac-breathe",
    dur: 9,
    delay: 0,
    show: "hidden md:block",
  },
  {
    className: "top-[70%] left-[9%] w-7",
    motion: "zodiac-drift",
    dur: 24,
    delay: 3.5,
    show: "hidden lg:block",
  },
  {
    className: "top-[30%] right-[12%] w-11",
    motion: "zodiac-spin",
    dur: 54,
    delay: 0,
    show: "hidden md:block",
  },
  {
    className: "top-[82%] right-[18%] w-8",
    motion: "zodiac-breathe",
    dur: 11,
    delay: 4.2,
    show: "hidden lg:block",
  },
  {
    className: "top-[6%] left-[44%] w-6",
    motion: "zodiac-drift",
    dur: 29,
    delay: 1.8,
    show: "block",
  },
  {
    className: "top-[44%] right-[5%] w-9",
    motion: "zodiac-breathe",
    dur: 13,
    delay: 2.4,
    show: "hidden xl:block",
  },
  {
    className: "top-[88%] left-[34%] w-7",
    motion: "zodiac-spin",
    dur: 68,
    delay: 0,
    show: "hidden sm:block",
  },
] as const;

function ZodiacGlyphs() {
  return (
    <>
      {GLYPHS.map((g, i) => (
        <div
          key={i}
          className={`zodiac-glyph ${g.motion} ${g.className} ${g.show}`}
          style={{ animationDuration: `${g.dur}s`, animationDelay: `${g.delay}s` }}
        >
          <TaurusGlyph />
        </div>
      ))}
    </>
  );
}

// Flecks of ink rising off the sheet. Deterministic (no Math.random) so the
// server and client render the same field.
const FLECKS = [
  { left: "6%", top: "28%", size: 4, delay: 0, duration: 13 },
  { left: "14%", top: "62%", size: 3, delay: 4.5, duration: 16 },
  { left: "22%", top: "18%", size: 5, delay: 8.2, duration: 14 },
  { left: "31%", top: "78%", size: 3, delay: 2.1, duration: 18 },
  { left: "39%", top: "44%", size: 4, delay: 11.4, duration: 15 },
  { left: "47%", top: "88%", size: 3, delay: 6.3, duration: 12 },
  { left: "55%", top: "22%", size: 5, delay: 9.8, duration: 17 },
  { left: "63%", top: "66%", size: 3, delay: 1.2, duration: 14 },
  { left: "71%", top: "36%", size: 4, delay: 13.0, duration: 16 },
  { left: "79%", top: "80%", size: 3, delay: 5.4, duration: 13 },
  { left: "87%", top: "50%", size: 4, delay: 10.1, duration: 19 },
  { left: "94%", top: "14%", size: 3, delay: 3.3, duration: 15 },
] as const;

/**
 * The press-room layer: a drifting halftone field and ledger grid, two
 * counter-rotating registration rings, a slow wash of ink across the sheet,
 * and rising flecks. All transform/opacity, all in CSS, all stilled by
 * prefers-reduced-motion.
 */
function PressRoom() {
  return (
    <>
      <div className="press-mask">
        <div className="press-drift ledger" />
        <div className="press-drift halftone" />
      </div>

      {/* Registration rings. Hidden below sm, where there is no margin for
          them to live in without crossing the text. */}
      <div className="absolute inset-0 hidden sm:block">
        <div className="press-ring absolute -top-[18rem] -left-[16rem] h-[42rem] w-[42rem]" />
        <div className="press-ring press-ring-2 absolute -right-[20rem] -bottom-[24rem] h-[52rem] w-[52rem]" />
      </div>

      <div className="ink-wash" />

      {/* Flecks: desktop only — twelve extra animating layers is not a trade
          worth making on a phone. */}
      <div className="hidden md:block">
        {FLECKS.map((f, i) => (
          <span
            key={i}
            className="ink-fleck"
            style={{
              left: f.left,
              top: f.top,
              width: f.size,
              height: f.size,
              animationDelay: `${f.delay}s`,
              animationDuration: `${f.duration}s`,
            }}
          />
        ))}
      </div>
    </>
  );
}

export function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <AnimalParade />

      <PressRoom />

      {/* Zodiac layer: the Taurus chart at three sizes, the glyph scattered
          across the page, and the star sparkles behind both. */}
      <div className="celestial">
        <TaurusConstellation className="right-5 bottom-8 hidden w-32 xl:block 2xl:w-40" label />
        <TaurusConstellation
          className="top-[11%] left-[4%] hidden w-24 lg:block xl:w-28"
          delay={1.2}
          float={23}
        />
        <TaurusConstellation
          className="top-[54%] left-[2%] hidden w-20 2xl:block"
          delay={2.4}
          float={27}
        />
        <ZodiacGlyphs />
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
    </div>
  );
}

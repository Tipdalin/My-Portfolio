"use client";

import { useSyncExternalStore } from "react";

/**
 * Seasonal falling layer: snow in winter, tumbling autumn leaves in
 * September–November. The season comes from the visitor's clock, read with
 * useSyncExternalStore (Cache-Components-safe: the server prerenders winter
 * and the client corrects itself right after hydration). All animation is
 * CSS transform/opacity, defined in globals.css, hidden for reduced motion.
 */

type Season = "autumn" | "winter";

/** Set to "autumn" or "winter" to pin the season; null picks it by date. */
const FORCE_SEASON: Season | null = "winter";

const noopSubscribe = () => () => {};
function useSeason(): Season {
  const month = useSyncExternalStore(
    noopSubscribe,
    () => new Date().getMonth(),
    () => 11, // server prerender: December → winter
  );
  if (FORCE_SEASON) return FORCE_SEASON;
  return month >= 8 && month <= 10 ? "autumn" : "winter";
}

interface Flake {
  left: string;
  size: number;
  fall: number;
  sway: number;
  delay: number;
  drift: string;
  opacity: number;
  mobile: boolean;
  spin?: number; // crystal flakes spin; dots don't
}

// Snowfall field (deterministic). Negative delays scatter flakes down the
// viewport on first paint. `mobile: false` flakes are hidden on small screens.
const SNOWFLAKES: Flake[] = [
  { left: "3%", size: 4, fall: 13, sway: 3.1, delay: -2, drift: "1.5rem", opacity: 0.85, mobile: true },
  { left: "9%", size: 3, fall: 17, sway: 3.8, delay: -9, drift: "-1rem", opacity: 0.5, mobile: false },
  { left: "16%", size: 5, fall: 11, sway: 2.9, delay: -5, drift: "2rem", opacity: 0.9, mobile: true },
  { left: "23%", size: 3, fall: 18, sway: 4.2, delay: -12, drift: "-1.5rem", opacity: 0.45, mobile: false },
  { left: "30%", size: 4, fall: 14, sway: 3.3, delay: -7, drift: "1rem", opacity: 0.75, mobile: true },
  { left: "38%", size: 3, fall: 16, sway: 3.6, delay: -1, drift: "-2rem", opacity: 0.55, mobile: false },
  { left: "45%", size: 5, fall: 12, sway: 3, delay: -4, drift: "1.5rem", opacity: 0.9, mobile: true },
  { left: "53%", size: 3, fall: 19, sway: 4, delay: -10, drift: "-1rem", opacity: 0.4, mobile: false },
  { left: "60%", size: 4, fall: 13.5, sway: 3.2, delay: -6, drift: "2rem", opacity: 0.8, mobile: true },
  { left: "68%", size: 3, fall: 17.5, sway: 3.9, delay: -13, drift: "-1.5rem", opacity: 0.5, mobile: false },
  { left: "75%", size: 5, fall: 11.5, sway: 2.8, delay: -3, drift: "1rem", opacity: 0.85, mobile: true },
  { left: "82%", size: 3, fall: 18.5, sway: 4.1, delay: -8, drift: "-2rem", opacity: 0.45, mobile: false },
  { left: "89%", size: 4, fall: 14.5, sway: 3.4, delay: -11, drift: "1.5rem", opacity: 0.7, mobile: true },
  { left: "96%", size: 3, fall: 16.5, sway: 3.7, delay: -0.5, drift: "-1rem", opacity: 0.55, mobile: false },
  { left: "12%", size: 16, fall: 21, sway: 4.5, delay: -6, drift: "2.5rem", opacity: 0.6, mobile: true, spin: 9 },
  { left: "35%", size: 14, fall: 23, sway: 5, delay: -14, drift: "-2.5rem", opacity: 0.5, mobile: false, spin: 11 },
  { left: "58%", size: 18, fall: 19, sway: 4.2, delay: -2, drift: "2rem", opacity: 0.65, mobile: true, spin: 8 },
  { left: "86%", size: 15, fall: 22, sway: 4.8, delay: -10, drift: "-2rem", opacity: 0.55, mobile: false, spin: 12 },
];

interface LeafFlake extends Omit<Flake, "spin"> {
  tumble: number;
  color: string;
}

// Autumn leaf field: warm ambers and coppers plus one orchid tying into the
// brand palette. Same deterministic, mid-fall-on-load approach as the snow.
const LEAVES: LeafFlake[] = [
  { left: "4%", size: 16, fall: 14, sway: 3.4, delay: -3, drift: "1.5rem", opacity: 0.8, mobile: true, tumble: 5.5, color: "#e8a04c" },
  { left: "11%", size: 13, fall: 18, sway: 4, delay: -10, drift: "-2rem", opacity: 0.6, mobile: false, tumble: 6.5, color: "#d97b4a" },
  { left: "19%", size: 18, fall: 12.5, sway: 3.1, delay: -6, drift: "2rem", opacity: 0.85, mobile: true, tumble: 5, color: "#c9564a" },
  { left: "27%", size: 14, fall: 19, sway: 4.3, delay: -13, drift: "-1.5rem", opacity: 0.55, mobile: false, tumble: 7, color: "#e8c06c" },
  { left: "34%", size: 17, fall: 15, sway: 3.5, delay: -8, drift: "1rem", opacity: 0.75, mobile: true, tumble: 5.8, color: "#d97b4a" },
  { left: "42%", size: 13, fall: 17, sway: 3.8, delay: -1.5, drift: "-2rem", opacity: 0.6, mobile: false, tumble: 6.2, color: "#f0abfc" },
  { left: "50%", size: 19, fall: 13, sway: 3.2, delay: -5, drift: "1.8rem", opacity: 0.9, mobile: true, tumble: 5.2, color: "#e8a04c" },
  { left: "58%", size: 14, fall: 20, sway: 4.1, delay: -11, drift: "-1rem", opacity: 0.5, mobile: false, tumble: 6.8, color: "#c9564a" },
  { left: "65%", size: 16, fall: 14.5, sway: 3.3, delay: -7, drift: "2rem", opacity: 0.8, mobile: true, tumble: 5.6, color: "#e8c06c" },
  { left: "73%", size: 13, fall: 18.5, sway: 3.9, delay: -14, drift: "-1.8rem", opacity: 0.55, mobile: false, tumble: 6.4, color: "#d97b4a" },
  { left: "80%", size: 18, fall: 12, sway: 3, delay: -4, drift: "1.2rem", opacity: 0.85, mobile: true, tumble: 5.1, color: "#e8a04c" },
  { left: "88%", size: 14, fall: 19.5, sway: 4.2, delay: -9, drift: "-2rem", opacity: 0.6, mobile: false, tumble: 7.2, color: "#f0abfc" },
  { left: "95%", size: 16, fall: 15.5, sway: 3.6, delay: -12, drift: "1.5rem", opacity: 0.75, mobile: true, tumble: 5.9, color: "#c9564a" },
  { left: "47%", size: 12, fall: 21, sway: 4.4, delay: -0.5, drift: "-1.2rem", opacity: 0.5, mobile: false, tumble: 6.9, color: "#e8c06c" },
];

// Six-arm snowflake crystal with small branch ticks.
function Crystal({ size }: { size: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      aria-hidden
    >
      <path d="M12 2v20M3.3 7l17.4 10M20.7 7 3.3 17M12 6l-2-2.2M12 6l2-2.2M12 18l-2 2.2M12 18l2 2.2M6 8.6l-2.9-.5M6 15.4l-2.9.5M18 8.6l2.9-.5M18 15.4l2.9.5" />
    </svg>
  );
}

// Stylized leaf with a center vein, filled with currentColor.
function Leaf({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden>
      <path d="M20 4C10 4 4 10 4 20c10 0 16-6 16-16Z" fill="currentColor" />
      <path
        d="M6.5 17.5C10 14 14 10 18 6"
        fill="none"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function flakeStyle(f: Flake | LeafFlake): React.CSSProperties {
  return {
    left: f.left,
    "--fall-duration": `${f.fall}s`,
    "--fall-delay": `${f.delay}s`,
    "--sway-duration": `${f.sway}s`,
    "--drift": f.drift,
    "--flake-opacity": f.opacity,
  } as React.CSSProperties;
}

export function SeasonalFall() {
  const season = useSeason();

  if (season === "autumn") {
    return (
      <div className="snow-layer">
        {LEAVES.map((f, i) => (
          <span
            key={i}
            className={f.mobile ? "snowflake" : "snowflake hidden sm:block"}
            style={flakeStyle(f)}
          >
            <span className="snow-sway">
              <span
                className="leaf"
                style={{ color: f.color, "--spin-duration": `${f.tumble}s` } as React.CSSProperties}
              >
                <Leaf size={f.size} />
              </span>
            </span>
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className="snow-layer">
      {SNOWFLAKES.map((f, i) => (
        <span
          key={i}
          className={f.mobile ? "snowflake" : "snowflake hidden sm:block"}
          style={flakeStyle(f)}
        >
          <span className="snow-sway">
            {f.spin ? (
              <span
                className="snow-crystal"
                style={{ "--spin-duration": `${f.spin}s` } as React.CSSProperties}
              >
                <Crystal size={f.size} />
              </span>
            ) : (
              <span className="snow-dot" style={{ width: f.size, height: f.size }} />
            )}
          </span>
        </span>
      ))}
    </div>
  );
}

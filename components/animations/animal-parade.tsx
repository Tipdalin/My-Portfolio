/**
 * The background menagerie: a panda peeking over the bottom edge, a monkey
 * swinging from the top, a fox trotting past, a hopping rabbit, a sitting cat
 * and a bird crossing the sky.
 *
 * Every animal is a flat SVG built from circles and rounded strokes — the same
 * geometry Fredoka is built from, so they sit with the type rather than
 * against it. Their colours are fixed hex rather than theme tokens: a panda
 * that re-tints with the palette stops reading as a panda. They are kept to
 * the page margins and run at reduced opacity so they never compete with the
 * text scrolling over them.
 *
 * All motion is CSS transform on a `fixed` layer, defined in globals.css and
 * stilled by prefers-reduced-motion.
 */

// Shared ink colour for eyes, noses and mouths.
const INK = "#3a2f28";

function Panda() {
  return (
    <svg viewBox="0 0 100 82" aria-hidden>
      {/* ears */}
      <circle cx="26" cy="22" r="11" fill="#2f2f38" />
      <circle cx="74" cy="22" r="11" fill="#2f2f38" />
      {/* head */}
      <ellipse cx="50" cy="40" rx="32" ry="29" fill="#f8f4ec" />
      {/* eye patches */}
      <ellipse cx="36" cy="38" rx="9" ry="11.5" transform="rotate(-18 36 38)" fill="#2f2f38" />
      <ellipse cx="64" cy="38" rx="9" ry="11.5" transform="rotate(18 64 38)" fill="#2f2f38" />
      <circle cx="37" cy="37" r="3.4" fill="#f8f4ec" />
      <circle cx="63" cy="37" r="3.4" fill="#f8f4ec" />
      {/* muzzle */}
      <ellipse cx="50" cy="51" rx="4.8" ry="3.6" fill="#2f2f38" />
      <path
        d="M43 57 q7 6.5 14 0"
        stroke="#2f2f38"
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
      />
      {/* paws over the edge */}
      <rect x="12" y="63" width="20" height="13" rx="6.5" fill="#2f2f38" />
      <rect x="68" y="63" width="20" height="13" rx="6.5" fill="#2f2f38" />
    </svg>
  );
}

function Monkey() {
  return (
    <svg viewBox="0 0 100 142" aria-hidden>
      {/* the vine it hangs from, drawn up to the top edge */}
      <path d="M50 0 L50 17" stroke="#7d8a52" strokeWidth="3.5" strokeLinecap="round" />
      {/* arm, behind the head */}
      <path d="M49 21 L46 58" stroke="#a9743f" strokeWidth="9" strokeLinecap="round" />
      <circle cx="50" cy="18" r="6.5" fill="#a9743f" />
      {/* tail */}
      <path
        d="M62 90 q18 8 11 24 q-5 11 -13 6"
        stroke="#a9743f"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
      {/* legs */}
      <path d="M36 104 q-5 12 1 17" stroke="#a9743f" strokeWidth="9" strokeLinecap="round" />
      <path d="M52 104 q5 12 -1 17" stroke="#a9743f" strokeWidth="9" strokeLinecap="round" />
      {/* body */}
      <ellipse cx="44" cy="86" rx="19" ry="22" fill="#a9743f" />
      <ellipse cx="44" cy="90" rx="12" ry="15" fill="#e9c69d" />
      {/* ears */}
      <circle cx="26" cy="56" r="8" fill="#a9743f" />
      <circle cx="26" cy="56" r="4.5" fill="#e9c69d" />
      <circle cx="62" cy="56" r="8" fill="#a9743f" />
      <circle cx="62" cy="56" r="4.5" fill="#e9c69d" />
      {/* head */}
      <circle cx="44" cy="58" r="18" fill="#a9743f" />
      <ellipse cx="44" cy="62" rx="12.5" ry="11.5" fill="#e9c69d" />
      <circle cx="39" cy="56" r="2.6" fill={INK} />
      <circle cx="49" cy="56" r="2.6" fill={INK} />
      <circle cx="41.5" cy="64" r="1.3" fill={INK} />
      <circle cx="46.5" cy="64" r="1.3" fill={INK} />
      <path d="M38 67 q6 5 12 0" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function Fox() {
  // Legs swing around their own hip, so each carries its own transform-origin.
  const legs = [
    { x: 46, cls: "animal-leg" },
    { x: 58, cls: "animal-leg animal-leg-b" },
    { x: 74, cls: "animal-leg animal-leg-b" },
    { x: 86, cls: "animal-leg" },
  ];

  return (
    <svg viewBox="0 0 130 86" aria-hidden>
      {/* brush tail */}
      <ellipse cx="31" cy="40" rx="20" ry="10.5" transform="rotate(-30 31 40)" fill="#d9793c" />
      <circle cx="17" cy="31" r="7.5" fill="#f6efe2" />
      {legs.map((l) => (
        <rect
          key={l.x}
          className={l.cls}
          x={l.x}
          y="56"
          width="7.5"
          height="22"
          rx="3.75"
          fill="#9c4f27"
          style={{ transformOrigin: `${l.x + 3.75}px 58px` }}
        />
      ))}
      {/* body */}
      <ellipse cx="66" cy="50" rx="30" ry="17" fill="#d9793c" />
      <ellipse cx="81" cy="55" rx="11" ry="8" fill="#f6efe2" />
      {/* ears */}
      <path d="M80 26 L82 8 L93 21 Z" fill="#d9793c" />
      <path d="M97 21 L108 9 L107 26 Z" fill="#d9793c" />
      <path d="M84 24 L85 14 L91 22 Z" fill="#c2554f" />
      <path d="M99 22 L105 14 L104 25 Z" fill="#c2554f" />
      {/* head and muzzle */}
      <circle cx="93" cy="37" r="16" fill="#d9793c" />
      <path d="M101 40 q16 2 19 8 q-11 5 -19 -1 z" fill="#f6efe2" />
      <circle cx="97" cy="33" r="2.6" fill={INK} />
      <circle cx="119" cy="47" r="2.8" fill={INK} />
    </svg>
  );
}

function Rabbit() {
  return (
    <svg viewBox="0 0 80 96" aria-hidden>
      {/* ears */}
      <g className="animal-ears" style={{ transformOrigin: "40px 44px" }}>
        <ellipse cx="30" cy="22" rx="7" ry="20" transform="rotate(-10 30 22)" fill="#cfc6ba" />
        <ellipse cx="30" cy="23" rx="3.4" ry="14" transform="rotate(-10 30 23)" fill="#e9b9bd" />
        <ellipse cx="50" cy="22" rx="7" ry="20" transform="rotate(10 50 22)" fill="#cfc6ba" />
        <ellipse cx="50" cy="23" rx="3.4" ry="14" transform="rotate(10 50 23)" fill="#e9b9bd" />
      </g>
      {/* body */}
      <ellipse cx="40" cy="74" rx="22" ry="18" fill="#cfc6ba" />
      <circle cx="62" cy="76" r="7" fill="#f2eee6" />
      {/* head */}
      <circle cx="40" cy="52" r="18" fill="#cfc6ba" />
      <circle cx="33" cy="49" r="2.7" fill={INK} />
      <circle cx="47" cy="49" r="2.7" fill={INK} />
      <ellipse cx="40" cy="57" rx="3" ry="2.2" fill="#e08a94" />
      <path d="M34 62 q6 5 12 0" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* feet */}
      <ellipse cx="26" cy="90" rx="10" ry="5" fill="#f2eee6" />
      <ellipse cx="52" cy="90" rx="10" ry="5" fill="#f2eee6" />
    </svg>
  );
}

function Cat() {
  return (
    <svg viewBox="0 0 96 104" aria-hidden>
      {/* tail, swaying from where it meets the body */}
      <path
        className="animal-tail"
        style={{ transformOrigin: "60px 86px" }}
        d="M60 86 q26 6 22 -18 q-2 -12 -12 -10"
        stroke="#6f6a7d"
        strokeWidth="8"
        fill="none"
        strokeLinecap="round"
      />
      {/* body */}
      <path d="M40 46 q24 0 24 30 q0 20 -24 20 q-24 0 -24 -20 q0 -30 24 -30 z" fill="#6f6a7d" />
      <ellipse cx="40" cy="80" rx="11" ry="15" fill="#f0ece3" />
      {/* ears */}
      <path d="M22 28 L20 8 L38 20 Z" fill="#6f6a7d" />
      <path d="M58 20 L76 8 L74 28 Z" fill="#6f6a7d" />
      <path d="M25 26 L24 14 L34 21 Z" fill="#e0a0a8" />
      <path d="M62 21 L72 14 L71 26 Z" fill="#e0a0a8" />
      {/* head */}
      <circle cx="48" cy="34" r="20" fill="#6f6a7d" />
      <g className="animal-blink" style={{ transformOrigin: "48px 31px" }}>
        <ellipse cx="40" cy="31" rx="3" ry="4" fill={INK} />
        <ellipse cx="56" cy="31" rx="3" ry="4" fill={INK} />
      </g>
      <ellipse cx="48" cy="40" rx="8" ry="6" fill="#f0ece3" />
      <path d="M48 39 l-3 2.5 h6 z" fill="#e0a0a8" />
      <path
        d="M48 42 q-4 4 -7 1 M48 42 q4 4 7 1"
        stroke={INK}
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Bird() {
  return (
    <svg viewBox="0 0 92 56" aria-hidden>
      {/* Drawn beak-right, then mirrored as a whole, because `bird-fly` crosses
          right to left and a bird travelling tail-first reads as a mistake.
          The flip lives here rather than in the keyframes so the animation
          stays purely about travel, and it sits outside the wing's own
          rotation so the flap mirrors with the body. */}
      <g transform="translate(92 0) scale(-1 1)">
        {/* tail — a flat fan swept back, not a vertical fork, which is what
            separates a bird in silhouette from a fish */}
        <path d="M28 32 q-18 1 -24 9 q13 2 24 -2 z" fill="#4a86a8" />
        {/* body */}
        <ellipse cx="46" cy="30" rx="22" ry="15" fill="#5b9ec4" />
        <ellipse cx="48" cy="38" rx="12" ry="6" fill="#cde6f1" />
        {/* head and beak */}
        <circle cx="66" cy="21" r="12" fill="#5b9ec4" />
        <path d="M76 18 L91 22.5 L76 27 Z" fill="#f0b84a" />
        <circle cx="70" cy="18" r="2.3" fill={INK} />
        {/* wing, flapping from the shoulder */}
        <path
          className="animal-wing"
          style={{ transformOrigin: "44px 26px" }}
          d="M44 26 q17 -7 25 5 q-13 11 -27 1 z"
          fill="#3f7a9c"
        />
      </g>
    </svg>
  );
}

/**
 * Placement is all margin work: the content column is 64rem and centred, so
 * the cast is pinned to the page edges, and the three that need horizontal
 * room only appear once the viewport is wide enough to give it to them.
 */
export function AnimalParade() {
  return (
    <div aria-hidden className="animal-layer absolute inset-0 overflow-hidden">
      {/* Panda, peeking over the bottom-left corner. */}
      <div className="animal animal-peek absolute bottom-0 left-[3%] w-20 sm:left-[5%] sm:w-24 lg:w-28">
        <Panda />
      </div>

      {/* Monkey, swinging from the top edge on its vine. */}
      <div className="animal animal-swing absolute top-0 right-[6%] w-16 sm:right-[9%] sm:w-20 lg:w-24">
        <Monkey />
      </div>

      {/* Fox, trotting the length of the page. */}
      <div className="animal animal-trot absolute bottom-[4%] hidden w-28 md:block lg:w-32">
        <Fox />
      </div>

      {/* Bird, crossing above. */}
      <div className="animal animal-fly absolute top-[14%] hidden w-20 md:block lg:w-24">
        <Bird />
      </div>

      {/* Rabbit, hopping in the right margin. Held to xl, and kept well
          above the bottom corner, which is where the Taurus chart lives. */}
      <div className="animal animal-hop absolute right-[3%] bottom-[34%] hidden w-16 xl:block 2xl:w-20">
        <Rabbit />
      </div>

      {/* Cat, sitting out the left margin. */}
      <div className="animal animal-sit absolute bottom-[18%] left-[2%] hidden w-20 xl:block 2xl:w-24">
        <Cat />
      </div>
    </div>
  );
}

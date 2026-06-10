/**
 * BackgroundArt — right-side silhouette art trail
 * Themes:
 *   ☕ Espresso — South Indian filter coffee, iced coffee, matcha cup, coffee beans
 *   🎬 Ube     — film strip, film reel, clapperboard
 *   🌿 Matcha  — jasmine strand, temple gopuram
 */

const UBE = "#9b7fc7";
const MATCHA = "#7fa86b";
const ESPRESSO = "#c47a3a";

// ─── Coffee: South Indian filter coffee (tumbler sitting in davara bowl) ───
function FilterCoffee({ x, y, scale = 1, op = 0.08 }: {
  x: number; y: number; scale?: number; op?: number;
}) {
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {/* Tumbler body — straight steel cylinder */}
      <rect x="-11" y="-32" width="22" height="30" rx="1.5"
        fill={ESPRESSO} opacity={op} />
      {/* Tumbler top rim ellipse */}
      <ellipse cx="0" cy="-32" rx="12" ry="3.5"
        fill={ESPRESSO} opacity={op} />
      {/* Tumbler bottom sits inside davara */}
      <ellipse cx="0" cy="-2" rx="11" ry="3"
        fill={ESPRESSO} opacity={op * 0.7} />
      {/* Davara bowl — wide, shallow */}
      <path d="M -22 -2 Q -22 8 0 10 Q 22 8 22 -2 Z"
        fill={ESPRESSO} opacity={op * 0.8} />
      <ellipse cx="0" cy="-2" rx="22" ry="5.5"
        fill={ESPRESSO} opacity={op} />
      {/* Steam wisps */}
      <path d="M -5 -36 Q -9 -44 -5 -52" fill="none"
        stroke={ESPRESSO} strokeWidth="1.2" strokeLinecap="round" opacity={op * 0.6} />
      <path d="M 2 -38 Q 6 -46 2 -54" fill="none"
        stroke={ESPRESSO} strokeWidth="1.2" strokeLinecap="round" opacity={op * 0.5} />
      <path d="M 9 -36 Q 13 -44 9 -52" fill="none"
        stroke={ESPRESSO} strokeWidth="1.2" strokeLinecap="round" opacity={op * 0.4} />
    </g>
  );
}

// ─── Coffee: Iced coffee — tall glass with dome lid + straw ───
function IcedCoffee({ x, y, scale = 1, op = 0.07 }: {
  x: number; y: number; scale?: number; op?: number;
}) {
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {/* Glass body — slightly tapered (wider at top) */}
      <path d="M -12 0 L -14 38 L 14 38 L 12 0 Z"
        fill={ESPRESSO} opacity={op} />
      {/* Top rim ellipse */}
      <ellipse cx="0" cy="0" rx="13" ry="3.5"
        fill={ESPRESSO} opacity={op} />
      {/* Bottom ellipse */}
      <ellipse cx="0" cy="38" rx="14" ry="3.5"
        fill={ESPRESSO} opacity={op} />
      {/* Dome lid */}
      <path d="M -12 0 Q 0 -14 12 0"
        fill={ESPRESSO} opacity={op * 0.9} />
      {/* Straw — angled, sticking out of dome */}
      <path d="M 5 -18 L 8 38" fill="none"
        stroke={ESPRESSO} strokeWidth="2.5" strokeLinecap="round" opacity={op * 0.9} />
      {/* Ice cube highlights (lighter fill blocks) */}
      <rect x="-8" y="16" width="9" height="8" rx="1.5"
        fill={ESPRESSO} opacity={op * 0.5} />
      <rect x="2" y="12" width="8" height="9" rx="1.5"
        fill={ESPRESSO} opacity={op * 0.4} />
    </g>
  );
}

// ─── Coffee: Matcha cup — wide ceramic chawan-style bowl with saucer ───
function MatchaCup({ x, y, scale = 1, op = 0.07 }: {
  x: number; y: number; scale?: number; op?: number;
}) {
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {/* Cup body — wide, slightly tapered downward */}
      <path d="M -18 2 L -14 28 L 14 28 L 18 2 Z"
        fill={MATCHA} opacity={op} />
      {/* Top rim ellipse */}
      <ellipse cx="0" cy="2" rx="19" ry="5"
        fill={MATCHA} opacity={op} />
      {/* Bottom ellipse */}
      <ellipse cx="0" cy="28" rx="9" ry="2.5"
        fill={MATCHA} opacity={op * 0.7} />
      {/* Handle — small D-loop */}
      <path d="M 14 8 Q 26 15 14 24 L 18 24 Q 31 15 18 8 Z"
        fill={MATCHA} opacity={op * 0.8} />
      {/* Saucer */}
      <ellipse cx="0" cy="31" rx="24" ry="5"
        fill={MATCHA} opacity={op * 0.7} />
      <path d="M -24 31 Q -24 38 0 40 Q 24 38 24 31 Z"
        fill={MATCHA} opacity={op * 0.5} />
    </g>
  );
}

// ─── Coffee bean ───
function Bean({ x, y, rotate = 0, size = 1, op = 0.07 }: {
  x: number; y: number; rotate?: number; size?: number; op?: number;
}) {
  return (
    <g transform={`translate(${x},${y}) rotate(${rotate})`}>
      <ellipse cx="0" cy="0" rx={11 * size} ry={7 * size}
        fill={ESPRESSO} opacity={op} />
      {/* Crease line — characteristic coffee bean line */}
      <path d={`M ${-10 * size} 0 Q 0 ${-2.5 * size} ${10 * size} 0`}
        fill="none" stroke="#0c0908" strokeWidth={String(1.2 * size)} opacity={op * 1.2} />
    </g>
  );
}

// ─── Film strip (vertical) ───
function FilmStrip({ x, y, frames = 4, op = 0.07 }: {
  x: number; y: number; frames?: number; op?: number;
}) {
  const stripH = frames * 58 + 16;
  return (
    <g transform={`translate(${x},${y})`} opacity={op}>
      {/* Strip body */}
      <rect x="0" y="0" width="42" height={stripH} rx="2" fill={UBE} />
      {/* Sprocket holes — cut out with dark bg color */}
      {Array.from({ length: frames + 1 }).map((_, i) => (
        <g key={i}>
          <rect x="-1" y={i * 58 + 11} width="9" height="11" rx="2"
            fill="#0c0908" />
          <rect x="34" y={i * 58 + 11} width="9" height="11" rx="2"
            fill="#0c0908" />
        </g>
      ))}
      {/* Frame dividers */}
      {Array.from({ length: frames - 1 }).map((_, i) => (
        <rect key={i} x="8" y={(i + 1) * 58 + 8} width="26" height="1"
          fill="#0c0908" opacity="0.6" />
      ))}
    </g>
  );
}

// ─── Film reel ───
function FilmReel({ x, y, r = 34, op = 0.07 }: {
  x: number; y: number; r?: number; op?: number;
}) {
  const holeAngles = [90, 210, 330].map(d => d * Math.PI / 180);
  const holeR = r * 0.5;
  const spokeAngles = [0, 60, 120, 180, 240, 300].map(d => d * Math.PI / 180);
  const hubR = r * 0.2;
  const innerR = r * 0.72;

  return (
    <g transform={`translate(${x},${y})`} opacity={op}>
      {/* Outer disk */}
      <circle cx="0" cy="0" r={r} fill={UBE} />
      {/* Inner ring gap */}
      <circle cx="0" cy="0" r={innerR} fill="#0c0908" opacity="0.5" />
      {/* Spoke structure */}
      {spokeAngles.map((rad, i) => (
        <line key={i}
          x1={Math.cos(rad) * hubR * 1.4} y1={Math.sin(rad) * hubR * 1.4}
          x2={Math.cos(rad) * innerR * 0.92} y2={Math.sin(rad) * innerR * 0.92}
          stroke={UBE} strokeWidth="3" opacity="1"
        />
      ))}
      {/* Hub */}
      <circle cx="0" cy="0" r={hubR * 1.2} fill={UBE} />
      <circle cx="0" cy="0" r={hubR * 0.5} fill="#0c0908" opacity="0.6" />
      {/* Hub holes */}
      {holeAngles.map((rad, i) => (
        <circle key={i}
          cx={Math.cos(rad) * holeR} cy={Math.sin(rad) * holeR}
          r={r * 0.12} fill="#0c0908"
        />
      ))}
    </g>
  );
}

// ─── Clapperboard ───
function Clapperboard({ x, y, op = 0.07 }: { x: number; y: number; op?: number }) {
  return (
    <g transform={`translate(${x},${y})`} opacity={op}>
      {/* Main board */}
      <rect x="0" y="14" width="58" height="44" rx="3" fill={UBE} />
      {/* Clapper top strip */}
      <rect x="0" y="2" width="58" height="14" rx="2" fill={UBE} />
      {/* Diagonal stripes — alternating dark blocks */}
      {[0, 12, 24, 36, 48].map((xv, i) => (
        i % 2 === 0 ? null :
        <polygon key={xv}
          points={`${xv},2 ${xv + 10},16 ${xv},16`}
          fill="#0c0908" opacity="0.5"
        />
      ))}
      {/* Lines on board */}
      <rect x="6" y="24" width="46" height="2" fill="#0c0908" opacity="0.3" />
      <rect x="6" y="34" width="46" height="2" fill="#0c0908" opacity="0.3" />
      <rect x="6" y="44" width="32" height="2" fill="#0c0908" opacity="0.3" />
    </g>
  );
}

// ─── Temple gopuram ───
const GOPURAM_PATH = [
  "M -22 0 L -22 -8 L -24 -8 L -24 -12",
  "L -18 -16 L -20 -16 L -20 -26",
  "L -14 -30 L -16 -30 L -16 -40",
  "L -10 -44 L -12 -44 L -12 -52",
  "L -7 -56 L -9 -56 L -9 -62",
  "L -4 -66 L -4 -70",
  "Q 0 -78 4 -70",
  "L 4 -66 L 7 -62 L 9 -62 L 9 -56",
  "L 7 -56 L 10 -52 L 12 -52 L 12 -44",
  "L 10 -44 L 14 -40 L 16 -40 L 16 -30",
  "L 14 -30 L 18 -26 L 20 -26 L 20 -16",
  "L 18 -16 L 24 -12 L 24 -8",
  "L 22 -8 L 22 0 Z",
].join(" ");

function Gopuram({ x, y, scale = 1, op = 0.06 }: {
  x: number; y: number; scale?: number; op?: number;
}) {
  return (
    <path d={GOPURAM_PATH}
      fill={MATCHA} opacity={op}
      transform={`translate(${x},${y}) scale(${scale})`}
    />
  );
}

// ─── Jasmine strand ───
function JasmineStrand({ x, y, count = 5, op = 0.07 }: {
  x: number; y: number; count?: number; op?: number;
}) {
  const gap = 20;
  return (
    <g transform={`translate(${x},${y})`} opacity={op}>
      {/* Vine path */}
      <path
        d={Array.from({ length: count }).map((_, i) =>
          `${i === 0 ? "M" : "Q"} ${i % 2 === 0 ? 6 : 16} ${i * gap} ${i % 2 === 0 ? 16 : 6} ${(i + 0.5) * gap}`
        ).join(" ")}
        fill="none" stroke={MATCHA} strokeWidth="0.8"
        strokeLinecap="round" opacity="0.8"
      />
      {/* Flower buds at each joint */}
      {Array.from({ length: count }).map((_, i) => {
        const bx = i % 2 === 0 ? 6 : 16;
        const by = i * gap;
        return (
          <g key={i} transform={`translate(${bx},${by})`}>
            {/* 5 petals */}
            {[0, 72, 144, 216, 288].map(deg => {
              const rad = deg * Math.PI / 180;
              return (
                <ellipse key={deg}
                  cx={Math.cos(rad) * 4} cy={Math.sin(rad) * 4}
                  rx="2.5" ry="3.5"
                  transform={`rotate(${deg}, ${Math.cos(rad) * 4}, ${Math.sin(rad) * 4})`}
                  fill={MATCHA}
                />
              );
            })}
            {/* Center */}
            <circle cx="0" cy="0" r="2" fill={MATCHA} />
          </g>
        );
      })}
    </g>
  );
}

// ══════════════════════════════════════════════════════
export function BackgroundArt() {
  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        right: 0,
        top: 0,
        width: "160px",
        height: "100%",
        pointerEvents: "none",
        overflow: "visible",
        zIndex: 1,
      }}
    >
      <svg
        width="160"
        height="5400"
        viewBox="0 0 160 5400"
        style={{ position: "absolute", top: 0, right: 0, overflow: "visible" }}
      >
        {/* ═══ HERO (y: 0 – 900) — Coffee intro ═══ */}

        {/* Filter coffee — top right hero */}
        <FilterCoffee x={112} y={160} scale={1.1} op={0.1} />

        {/* Coffee beans scattered */}
        <Bean x={148} y={280} rotate={-28} size={1} op={0.09} />
        <Bean x={122} y={370} rotate={20} size={0.85} op={0.08} />
        <Bean x={150} y={460} rotate={-45} size={1.1} op={0.08} />
        <Bean x={115} y={560} rotate={15} size={0.9} op={0.07} />

        {/* Iced coffee — lower hero area */}
        <IcedCoffee x={116} y={680} scale={0.95} op={0.09} />

        {/* ═══ ABOUT (y: 900 – 1650) — Coffee + jasmine ═══ */}

        <Bean x={152} y={950} rotate={30} op={0.08} />
        <Bean x={128} y={1050} rotate={-15} op={0.07} />

        {/* Matcha cup */}
        <MatchaCup x={110} y={1180} scale={1} op={0.09} />

        <Bean x={145} y={1360} rotate={10} size={0.9} op={0.07} />

        {/* Jasmine strand — Chennai motif */}
        <JasmineStrand x={120} y={1460} count={5} op={0.08} />

        {/* ═══ WORK (y: 1650 – 2550) — Cinema dominant ═══ */}

        {/* Film strip running down */}
        <FilmStrip x={110} y={1700} frames={5} op={0.09} />

        {/* Scattered beans (coffee bleeds into cinema) */}
        <Bean x={110} y={1730} rotate={-22} size={0.8} op={0.07} />
        <Bean x={152} y={1920} rotate={38} size={0.9} op={0.06} />

        {/* Film reel */}
        <FilmReel x={142} y={2120} r={30} op={0.09} />

        {/* Gopuram — Chennai peppered */}
        <Gopuram x={130} y={2280} scale={1.1} op={0.07} />

        {/* Clapperboard */}
        <Clapperboard x={95} y={2390} op={0.09} />

        {/* ═══ SKILLS (y: 2550 – 3300) — Cinema + coffee trails ═══ */}

        <FilmStrip x={118} y={2600} frames={3} op={0.07} />

        <Bean x={148} y={2650} rotate={-18} op={0.07} />

        {/* Second filter coffee */}
        <FilterCoffee x={108} y={2870} scale={0.9} op={0.08} />

        <FilmReel x={140} y={3100} r={24} op={0.08} />

        {/* ═══ EDUCATION (y: 3300 – 3800) — Culture ═══ */}

        <JasmineStrand x={122} y={3340} count={4} op={0.08} />

        <Bean x={150} y={3520} rotate={25} op={0.07} />

        {/* Iced coffee */}
        <IcedCoffee x={114} y={3640} scale={0.85} op={0.08} />

        {/* ═══ PUBLICATIONS (y: 3800 – 4350) — Mixed ═══ */}

        <FilmStrip x={114} y={3860} frames={3} op={0.07} />

        <Gopuram x={128} y={4100} scale={1} op={0.06} />

        <Bean x={148} y={4240} rotate={-35} op={0.07} />
        <Bean x={120} y={4320} rotate={12} size={0.85} op={0.06} />

        {/* ═══ CONTACT (y: 4350 – 5400) — Closing ═══ */}

        {/* Matcha cup */}
        <MatchaCup x={108} y={4420} scale={0.95} op={0.07} />

        <JasmineStrand x={126} y={4580} count={3} op={0.07} />

        {/* Final filter coffee — closing motif */}
        <FilterCoffee x={110} y={4820} scale={1} op={0.08} />

        <Bean x={148} y={5000} rotate={-20} op={0.06} />
        <Bean x={125} y={5080} rotate={30} size={0.9} op={0.05} />

        <FilmReel x={140} y={5200} r={20} op={0.06} />

      </svg>
    </div>
  );
}

/**
 * Chennai artistic banners — top & bottom of the page
 * Top:    Gopuram skyline with connecting arch row
 * Bottom: Marina Beach rolling wave silhouette
 */

const MATCHA = "#7fa86b";
const ESPRESSO = "#c47a3a";

// Accurate temple gopuram path
// Centered at (0,0), base at y=0, apex at roughly y=-100
// Stepped tiers narrowing toward a curved finial
const GOPURAM = [
  "M -30 0",
  "L -30 -10", "L -33 -10", "L -33 -15",      // base platform overhang
  "L -24 -19", "L -26 -19", "L -26 -30",       // tier 1
  "L -19 -34", "L -21 -34", "L -21 -46",       // tier 2
  "L -14 -50", "L -16 -50", "L -16 -60",       // tier 3
  "L -10 -64", "L -12 -64", "L -12 -72",       // tier 4
  "L -7 -76",  "L -9 -76",  "L -9 -83",        // tier 5
  "L -5 -87",  "L -5 -92",                      // finial base
  "Q 0 -104 5 -92",                             // curved apex
  "L 5 -87",
  "L 7 -83",   "L 9 -83",   "L 9 -76",
  "L 7 -76",   "L 10 -72",  "L 12 -72",  "L 12 -64",
  "L 10 -64",  "L 14 -60",  "L 16 -60",  "L 16 -50",
  "L 14 -50",  "L 19 -46",  "L 21 -46",  "L 21 -34",
  "L 19 -34",  "L 24 -30",  "L 26 -30",  "L 26 -19",
  "L 24 -19",  "L 33 -15",  "L 33 -10",
  "L 30 -10",  "L 30 0",    "Z",
].join(" ");

export function ChennaiTopBanner() {
  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: "100px",
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
      }}
    >
      <svg
        width="100%"
        height="100"
        viewBox="0 0 1200 100"
        preserveAspectRatio="xMidYMax meet"
        style={{ display: "block" }}
      >
        <defs>
          <linearGradient id="topFade" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#0c0908" stopOpacity="1" />
            <stop offset="10%"  stopColor="#0c0908" stopOpacity="0" />
            <stop offset="90%"  stopColor="#0c0908" stopOpacity="0" />
            <stop offset="100%" stopColor="#0c0908" stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* ── Gopuram skyline ── */}

        {/* Center — tallest */}
        <path d={GOPURAM} fill={MATCHA} opacity="0.09"
          transform="translate(600,100) scale(0.75)" />

        {/* Inner pair */}
        <path d={GOPURAM} fill={MATCHA} opacity="0.07"
          transform="translate(390,100) scale(0.52)" />
        <path d={GOPURAM} fill={MATCHA} opacity="0.07"
          transform="translate(810,100) scale(0.52)" />

        {/* Outer pair */}
        <path d={GOPURAM} fill={MATCHA} opacity="0.055"
          transform="translate(200,100) scale(0.38)" />
        <path d={GOPURAM} fill={MATCHA} opacity="0.055"
          transform="translate(1000,100) scale(0.38)" />

        {/* Edge pair — tiny */}
        <path d={GOPURAM} fill={MATCHA} opacity="0.04"
          transform="translate(75,100) scale(0.26)" />
        <path d={GOPURAM} fill={MATCHA} opacity="0.04"
          transform="translate(1125,100) scale(0.26)" />

        {/* ── Connecting arch row ── */}
        {[
          "M 85 100 Q 142 82 200 100",
          "M 215 100 Q 302 72 390 100",
          "M 415 100 Q 507 66 600 100",
          "M 625 100 Q 717 66 810 100",
          "M 828 100 Q 914 72 1000 100",
          "M 1015 100 Q 1070 82 1125 100",
        ].map((d, i) => (
          <path key={i} d={d} fill="none"
            stroke={MATCHA} strokeWidth="0.6" opacity="0.09" />
        ))}

        {/* ── Dot row at very top ── */}
        {Array.from({ length: 60 }).map((_, i) => (
          <circle key={i} cx={i * 20 + 10} cy={3} r="1"
            fill={MATCHA} opacity="0.08" />
        ))}

        {/* ── Ground horizon line ── */}
        <line x1="0" y1="99" x2="1200" y2="99"
          stroke={MATCHA} strokeWidth="0.5" opacity="0.1" />

        {/* ── Side fade ── */}
        <rect x="0" y="0" width="1200" height="100"
          fill="url(#topFade)" />
      </svg>
    </div>
  );
}

export function ChennaiBottomBanner() {
  return (
    <div
      aria-hidden
      style={{
        width: "100%",
        height: "80px",
        pointerEvents: "none",
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      <svg
        width="100%"
        height="80"
        viewBox="0 0 1200 80"
        preserveAspectRatio="xMidYMin meet"
        style={{ display: "block" }}
      >
        <defs>
          <linearGradient id="bottomFade" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor="#0c0908" stopOpacity="1" />
            <stop offset="10%"  stopColor="#0c0908" stopOpacity="0" />
            <stop offset="90%"  stopColor="#0c0908" stopOpacity="0" />
            <stop offset="100%" stopColor="#0c0908" stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* ── Dot row at top ── */}
        {Array.from({ length: 60 }).map((_, i) => (
          <circle key={i} cx={i * 20 + 10} cy={4} r="1"
            fill={MATCHA} opacity="0.08" />
        ))}

        {/* ── Top horizon line ── */}
        <line x1="0" y1="8" x2="1200" y2="8"
          stroke={MATCHA} strokeWidth="0.5" opacity="0.1" />

        {/* ── Marina Beach waves ── */}

        {/* Back wave — subtle, slow */}
        <path
          d="M 0 40 Q 150 18 300 40 Q 450 62 600 40 Q 750 18 900 40 Q 1050 62 1200 40 L 1200 80 L 0 80 Z"
          fill={MATCHA} opacity="0.045"
        />
        {/* Mid wave */}
        <path
          d="M 0 50 Q 100 32 200 50 Q 300 68 400 50 Q 500 32 600 50 Q 700 68 800 50 Q 900 32 1000 50 Q 1100 68 1200 50 L 1200 80 L 0 80 Z"
          fill={MATCHA} opacity="0.05"
        />
        {/* Front wave — most visible */}
        <path
          d="M 0 60 Q 150 46 300 60 Q 450 74 600 60 Q 750 46 900 60 Q 1050 74 1200 60 L 1200 80 L 0 80 Z"
          fill={MATCHA} opacity="0.06"
        />

        {/* Wave crest lines */}
        <path
          d="M 0 40 Q 150 18 300 40 Q 450 62 600 40 Q 750 18 900 40 Q 1050 62 1200 40"
          fill="none" stroke={MATCHA} strokeWidth="0.6" opacity="0.09"
        />
        <path
          d="M 0 50 Q 100 32 200 50 Q 300 68 400 50 Q 500 32 600 50 Q 700 68 800 50 Q 900 32 1000 50 Q 1100 68 1200 50"
          fill="none" stroke={MATCHA} strokeWidth="0.5" opacity="0.07"
        />

        {/* Sparkle dots on wave crests */}
        {[150, 300, 450, 600, 750, 900, 1050].map((x, i) => (
          <g key={i}>
            <circle cx={x} cy={i % 2 === 0 ? 22 : 35} r="1.5"
              fill={MATCHA} opacity="0.1" />
            <circle cx={x + 10} cy={i % 2 === 0 ? 19 : 32} r="0.8"
              fill={MATCHA} opacity="0.07" />
          </g>
        ))}

        {/* Mirrored gopurams peeking from bottom */}
        <path d={GOPURAM} fill={MATCHA} opacity="0.05"
          transform="translate(600,85) scale(0.3) rotate(180, 0, -52)" />
        <path d={GOPURAM} fill={MATCHA} opacity="0.035"
          transform="translate(300,85) scale(0.2) rotate(180, 0, -52)" />
        <path d={GOPURAM} fill={MATCHA} opacity="0.035"
          transform="translate(900,85) scale(0.2) rotate(180, 0, -52)" />

        {/* ── Side fade ── */}
        <rect x="0" y="0" width="1200" height="80"
          fill="url(#bottomFade)" />
      </svg>
    </div>
  );
}

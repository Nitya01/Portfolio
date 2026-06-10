import { motion } from "motion/react";
import { SectionWrapper, SectionHeading, itemVariants } from "./SectionWrapper";

const MATCHA = "#7fa86b";
const UBE = "#9b7fc7";
const ESPRESSO = "#c47a3a";

const pillars = [
  {
    emoji: "☕",
    label: "Coffeeholic",
    desc: "Filter coffee is a religion. Degree coffee shops of Chennai are my temples. Every algorithm is debugged one cup at a time.",
    accent: ESPRESSO,
  },
  {
    emoji: "🎬",
    label: "Cinema Buff",
    desc: "Mani Ratnam, K. Balachander, and Shankar shaped how I see narrative arcs — which is how I design user experiences.",
    accent: UBE,
  },
  {
    emoji: "🌶️",
    label: "Chennai Native",
    desc: "Born in the city of Bharatanatyam, Marina Beach, and ungodly summer heat. Proud Tamilian with a mother tongue that sounds like poetry.",
    accent: MATCHA,
  },
];

export function AboutSection() {
  return (
    <SectionWrapper id="about">
      <SectionHeading label="01 — Origin Story" title="About Me" accent={MATCHA} />

      <div className="grid md:grid-cols-2 gap-16 items-start">
        {/* Main paragraph */}
        <motion.div variants={itemVariants}>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "1.05rem",
              lineHeight: 1.88,
              color: "#cdc4ba",
              marginBottom: "1.5rem",
            }}
          >
            I'm a software engineer who builds things that matter — clean code by day, cinematic reels by night.
            Raised on the sounds of A.R. Rahman and the smell of freshly ground coffee beans, I bring the same
            intensity I have for a Mani Ratnam climax to every product I ship.
          </p>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "1.05rem",
              lineHeight: 1.88,
              color: "#cdc4ba",
              marginBottom: "1.5rem",
            }}
          >
            I believe great software, like great cinema, is about the invisible architecture — the frames the
            audience never notices but always feels. I obsess over developer experience, accessibility, and that
            subtle 200ms transition that makes a UI feel alive.
          </p>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "1.05rem",
              lineHeight: 1.88,
              color: "#9c8878",
            }}
          >
            When I'm not pushing commits, you'll find me hunting the best degree coffee in Mylapore, rewatching{" "}
            <em style={{ color: UBE }}>Alaipayuthey</em> for the 40th time, or arguing passionately
            about why Tamil literature deserves more recognition globally.
          </p>
        </motion.div>

        {/* Pillar cards */}
        <div className="flex flex-col gap-5">
          {pillars.map((p) => (
            <motion.div
              key={p.label}
              variants={itemVariants}
              whileHover={{ x: 6 }}
              transition={{ duration: 0.2 }}
              style={{
                display: "flex",
                gap: "1rem",
                padding: "1.2rem 1.4rem",
                background: "#171110",
                border: "1px solid rgba(255,255,255,0.05)",
                borderLeft: `3px solid ${p.accent}`,
                borderRadius: "4px",
                cursor: "default",
              }}
            >
              <span style={{ fontSize: "1.6rem", lineHeight: 1, marginTop: "2px" }}>{p.emoji}</span>
              <div>
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontWeight: 600,
                    fontSize: "1.1rem",
                    color: "#f0eae2",
                    marginBottom: "0.35rem",
                  }}
                >
                  {p.label}
                </p>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.85rem",
                    lineHeight: 1.72,
                    color: "#9c8878",
                  }}
                >
                  {p.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Kolam-inspired decorative border — multi-color */}
      <motion.div
        variants={itemVariants}
        className="mt-20 flex justify-center"
        aria-hidden
      >
        <svg width="240" height="20" viewBox="0 0 240 20" fill="none">
          <circle cx="10" cy="10" r="2" fill={ESPRESSO} opacity="0.5" />
          <circle cx="30" cy="10" r="3" fill="none" stroke={ESPRESSO} strokeWidth="1" opacity="0.4" />
          <circle cx="50" cy="10" r="2" fill={MATCHA} opacity="0.4" />
          <line x1="55" y1="10" x2="85" y2="10" stroke={MATCHA} strokeWidth="0.5" opacity="0.3" />
          <circle cx="95" cy="10" r="5" fill="none" stroke={UBE} strokeWidth="1" opacity="0.5" />
          <circle cx="95" cy="10" r="2" fill={UBE} opacity="0.6" />
          <line x1="105" y1="10" x2="135" y2="10" stroke={UBE} strokeWidth="0.5" opacity="0.3" />
          <circle cx="145" cy="10" r="5" fill="none" stroke={UBE} strokeWidth="1" opacity="0.5" />
          <circle cx="145" cy="10" r="2" fill={UBE} opacity="0.6" />
          <line x1="155" y1="10" x2="185" y2="10" stroke={MATCHA} strokeWidth="0.5" opacity="0.3" />
          <circle cx="190" cy="10" r="2" fill={MATCHA} opacity="0.4" />
          <circle cx="210" cy="10" r="3" fill="none" stroke={ESPRESSO} strokeWidth="1" opacity="0.4" />
          <circle cx="230" cy="10" r="2" fill={ESPRESSO} opacity="0.5" />
        </svg>
      </motion.div>
    </SectionWrapper>
  );
}

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ChevronDown, Coffee, Clapperboard, MapPin } from "lucide-react";

const FULL_NAME = "Arjun Krishnamurthy";
const TITLES = [
  "Software Engineer",
  "Digital Storyteller",
  "Open Source Contributor",
];

// Palette
const UBE = "#9b7fc7";
const UBE_LIGHT = "#c4a8e8";
const MATCHA = "#7fa86b";
const ESPRESSO = "#c47a3a";

function useTypewriter(text: string, speed = 55) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed("");
    setDone(false);
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(timer);
        setDone(true);
      }
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);

  return { displayed, done };
}

function RotatingTitle() {
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIdx((prev) => (prev + 1) % TITLES.length);
        setVisible(true);
      }, 400);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <span
      style={{
        display: "inline-block",
        color: UBE_LIGHT,
        fontStyle: "italic",
        transition: "opacity 0.4s, transform 0.4s",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(8px)",
      }}
    >
      {TITLES[idx]}
    </span>
  );
}

export function HeroSection() {
  const { displayed, done } = useTypewriter(FULL_NAME, 60);
  const [coffeeCups] = useState(2143);

  return (
    <section
      id="hero"
      className="relative flex flex-col items-center justify-center overflow-hidden"
      style={{ minHeight: "100vh", background: "#0c0908" }}
    >
      {/* Cinematic vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 60%, transparent 30%, rgba(0,0,0,0.72) 100%)",
        }}
      />

      {/* Ube glow — top left */}
      <div
        aria-hidden
        className="pointer-events-none absolute"
        style={{
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(155,127,199,0.07) 0%, transparent 70%)",
          top: "20%",
          left: "10%",
        }}
      />
      {/* Matcha glow — bottom right */}
      <div
        aria-hidden
        className="pointer-events-none absolute"
        style={{
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(127,168,107,0.05) 0%, transparent 70%)",
          bottom: "15%",
          right: "12%",
        }}
      />

      {/* Horizontal film-strip lines */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0"
        style={{ top: "8%", height: "1px", background: "rgba(155,127,199,0.07)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0"
        style={{ bottom: "8%", height: "1px", background: "rgba(155,127,199,0.07)" }}
      />

      {/* Content */}
      <div
        className="relative z-10 flex flex-col items-center text-center"
        style={{ padding: "0 1.5rem", maxWidth: "900px" }}
      >
        {/* Pre-title tag */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "0.66rem",
            letterSpacing: "0.32em",
            textTransform: "uppercase",
            color: MATCHA,
            marginBottom: "1.5rem",
            opacity: 0.9,
          }}
        >
          Chennai · 2024
        </motion.p>

        {/* Name with typewriter */}
        <div
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 700,
            fontSize: "clamp(3rem, 9vw, 7.5rem)",
            color: "#f0eae2",
            lineHeight: 0.95,
            letterSpacing: "-0.025em",
            minHeight: "1.05em",
            marginBottom: "1.5rem",
          }}
        >
          {displayed}
          <span
            style={{
              display: "inline-block",
              width: "3px",
              height: "0.75em",
              background: UBE,
              marginLeft: "4px",
              verticalAlign: "middle",
              animation: done ? "blink 1s step-end infinite" : "none",
            }}
          />
        </div>

        {/* Rotating title */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.8 }}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(1.2rem, 3vw, 2rem)",
            color: "#9c8878",
            marginBottom: "3rem",
            minHeight: "2.6rem",
            letterSpacing: "0.01em",
          }}
        >
          <RotatingTitle />
        </motion.div>

        {/* Fun fact cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 2.2 }}
          className="flex flex-wrap items-center justify-center gap-3"
          style={{ marginBottom: "4rem" }}
        >
          <FunFactBadge
            text={`☕ ${coffeeCups.toLocaleString()} cups brewed`}
            accent={ESPRESSO}
          />
          <FunFactBadge
            text="🎬 Mani Ratnam devotee"
            accent={UBE}
          />
          <FunFactBadge
            text="📍 Chennai, Tamil Nadu"
            accent={MATCHA}
          />
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 2.8 }}
          style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.4rem" }}
        >
          <p
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.6rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#9c8878",
            }}
          >
            Scroll
          </p>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown size={18} color={UBE} />
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
}

function FunFactBadge({ text, accent }: { text: string; accent: string }) {
  return (
    <div
      className="flex items-center gap-2"
      style={{
        background: `${accent}12`,
        border: `1px solid ${accent}35`,
        borderRadius: "4px",
        padding: "0.45rem 1rem",
        color: "#d4ccc6",
        fontFamily: "'DM Sans', sans-serif",
        fontSize: "0.8rem",
        letterSpacing: "0.01em",
      }}
    >
      {text}
    </div>
  );
}

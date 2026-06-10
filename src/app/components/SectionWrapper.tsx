import { motion } from "motion/react";
import { ReactNode } from "react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

interface SectionWrapperProps {
  id: string;
  children: ReactNode;
  className?: string;
}

export function SectionWrapper({ id, children, className = "" }: SectionWrapperProps) {
  return (
    <motion.section
      id={id}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className={`relative py-24 px-6 md:px-16 max-w-6xl mx-auto ${className}`}
    >
      {children}
    </motion.section>
  );
}

interface SectionHeadingProps {
  label: string;
  title: string;
  accent?: string;
}

export function SectionHeading({ label, title, accent = "#9b7fc7" }: SectionHeadingProps) {
  return (
    <motion.div variants={itemVariants} className="mb-16">
      <p
        className="mb-3 tracking-widest uppercase"
        style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: "0.68rem",
          color: accent,
          letterSpacing: "0.28em",
          opacity: 0.85,
        }}
      >
        {label}
      </p>
      <h2
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
          fontWeight: 600,
          color: "#f0eae2",
          lineHeight: 1.05,
          letterSpacing: "-0.01em",
        }}
      >
        {title}
      </h2>
      <div
        className="mt-4"
        style={{
          width: "3.5rem",
          height: "2px",
          background: `linear-gradient(90deg, ${accent}, transparent)`,
          borderRadius: "1px",
        }}
      />
    </motion.div>
  );
}

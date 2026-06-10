import { motion } from "motion/react";
import { SectionWrapper, SectionHeading, itemVariants } from "./SectionWrapper";

const ESPRESSO = "#c47a3a";
const ESPRESSO_LIGHT = "#e8a855";

const experiences = [
  {
    role: "Senior Software Engineer",
    company: "Zoho Corporation",
    location: "Chennai, India",
    period: "Jan 2022 — Present",
    type: "Full-time",
    bullets: [
      "Led the redesign of Zoho Projects' real-time collaboration engine, reducing latency by 38% across 4M+ active users.",
      "Built a TypeScript-first component library adopted by 6 product teams, cutting UI development time by 30%.",
      "Mentored a team of 5 junior engineers; introduced code review rituals that halved review cycle time.",
      "Championed accessibility audits, achieving WCAG 2.1 AA compliance across 3 flagship products.",
    ],
    tech: ["TypeScript", "React", "Node.js", "PostgreSQL", "Redis"],
  },
  {
    role: "Software Engineer",
    company: "Freshworks",
    location: "Chennai, India",
    period: "Jul 2019 — Dec 2021",
    type: "Full-time",
    bullets: [
      "Developed core features for Freshdesk's ticket automation pipeline handling 12M+ daily events.",
      "Integrated a ML-based ticket classification model, improving auto-routing accuracy from 64% to 89%.",
      "Migrated legacy Rails monolith modules to Node.js microservices, improving deploy frequency by 4×.",
      "Represented engineering in product sprint reviews, bridging the gap between design intent and technical constraints.",
    ],
    tech: ["Ruby on Rails", "JavaScript", "Python", "AWS", "Kafka"],
  },
  {
    role: "Software Engineering Intern",
    company: "Chargebee",
    location: "Chennai, India",
    period: "Jan 2019 — Jun 2019",
    type: "Internship",
    bullets: [
      "Built an internal revenue analytics dashboard used weekly by the finance and growth teams.",
      "Contributed to the public API documentation, improving developer onboarding NPS by 15 points.",
    ],
    tech: ["React", "Python", "MySQL"],
  },
];

export function WorkSection() {
  return (
    <SectionWrapper id="work">
      <SectionHeading label="02 — The Reel" title="Work Experience" accent={ESPRESSO} />

      <div className="relative">
        {/* Vertical timeline line */}
        <div
          aria-hidden
          className="absolute hidden md:block"
          style={{
            left: "0",
            top: "0",
            bottom: "0",
            width: "1px",
            background: `linear-gradient(to bottom, ${ESPRESSO}, rgba(196,122,58,0.08))`,
          }}
        />

        <div className="flex flex-col gap-12">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="relative md:pl-10"
            >
              {/* Timeline dot */}
              <div
                aria-hidden
                className="absolute hidden md:flex items-center justify-center"
                style={{
                  left: "-5px",
                  top: "6px",
                  width: "11px",
                  height: "11px",
                  borderRadius: "50%",
                  background: ESPRESSO,
                  boxShadow: `0 0 14px ${ESPRESSO}60`,
                }}
              />

              <motion.div
                whileHover={{ borderLeftColor: ESPRESSO_LIGHT, x: 4 }}
                transition={{ duration: 0.2 }}
                style={{
                  background: "#171110",
                  border: "1px solid rgba(255,255,255,0.05)",
                  borderLeft: `3px solid ${ESPRESSO}50`,
                  borderRadius: "4px",
                  padding: "1.8rem 2rem",
                }}
              >
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <h3
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontStyle: "italic",
                        fontWeight: 600,
                        fontSize: "1.35rem",
                        color: "#f0eae2",
                        marginBottom: "0.25rem",
                      }}
                    >
                      {exp.role}
                    </h3>
                    <p style={{ color: ESPRESSO_LIGHT, fontFamily: "'DM Sans', sans-serif", fontSize: "0.92rem", fontWeight: 500 }}>
                      {exp.company}
                      <span style={{ color: "#9c8878", marginLeft: "0.5rem", fontSize: "0.82rem" }}>
                        · {exp.location}
                      </span>
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span
                      style={{
                        fontFamily: "'DM Mono', monospace",
                        fontSize: "0.72rem",
                        color: "#9c8878",
                        letterSpacing: "0.05em",
                      }}
                    >
                      {exp.period}
                    </span>
                    <span
                      style={{
                        fontFamily: "'DM Mono', monospace",
                        fontSize: "0.63rem",
                        color: ESPRESSO,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        background: `${ESPRESSO}15`,
                        border: `1px solid ${ESPRESSO}35`,
                        padding: "2px 8px",
                        borderRadius: "2px",
                      }}
                    >
                      {exp.type}
                    </span>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="mb-5" style={{ paddingLeft: "0", listStyle: "none" }}>
                  {exp.bullets.map((b, j) => (
                    <li
                      key={j}
                      className="flex gap-3 mb-2"
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "0.875rem",
                        lineHeight: 1.72,
                        color: "#9c8878",
                      }}
                    >
                      <span style={{ color: ESPRESSO, marginTop: "0.55rem", fontSize: "0.4rem", flexShrink: 0 }}>◆</span>
                      {b}
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      style={{
                        fontFamily: "'DM Mono', monospace",
                        fontSize: "0.68rem",
                        letterSpacing: "0.04em",
                        color: ESPRESSO_LIGHT,
                        background: `${ESPRESSO}12`,
                        border: `1px solid ${ESPRESSO}30`,
                        padding: "2px 9px",
                        borderRadius: "2px",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

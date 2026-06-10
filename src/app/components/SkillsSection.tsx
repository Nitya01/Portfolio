import { motion } from "motion/react";
import { Award, Trophy, Code2 } from "lucide-react";
import { SectionWrapper, SectionHeading, itemVariants } from "./SectionWrapper";

const UBE = "#9b7fc7";
const UBE_LIGHT = "#c4a8e8";
const MATCHA = "#7fa86b";
const MATCHA_LIGHT = "#a8d190";
const ESPRESSO = "#c47a3a";
const ESPRESSO_LIGHT = "#e8a855";

const skills = {
  Languages: ["TypeScript", "Python", "Go", "Ruby", "SQL", "Bash"],
  Frontend: ["React", "Next.js", "Tailwind CSS", "GraphQL", "Vite", "Storybook"],
  Backend: ["Node.js", "FastAPI", "PostgreSQL", "Redis", "Kafka", "Docker"],
  Cloud: ["AWS (EC2, S3, Lambda)", "GCP", "Vercel", "Terraform", "CI/CD"],
  Other: ["System Design", "Accessibility (WCAG)", "Agile / Scrum", "Technical Writing"],
};

const certifications = [
  {
    title: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    year: "2023",
    badge: "☁️",
  },
  {
    title: "Google Cloud Professional Data Engineer",
    issuer: "Google Cloud",
    year: "2022",
    badge: "🔷",
  },
  {
    title: "MongoDB Certified Developer",
    issuer: "MongoDB University",
    year: "2021",
    badge: "🍃",
  },
  {
    title: "Meta Frontend Developer",
    issuer: "Meta / Coursera",
    year: "2020",
    badge: "🔵",
  },
];

const achievements = [
  {
    title: "Hack2Hire Chennai — 1st Place",
    desc: "Built a real-time accessibility audit tool for SPAs. Judged by Freshworks engineering leads.",
    year: "2023",
    icon: "🏆",
  },
  {
    title: "Open Source Spotlight — GitHub India",
    desc: "Recognised by GitHub India for maintaining a React testing utility with 2.4k stars.",
    year: "2022",
    icon: "⭐",
  },
  {
    title: "Best Technical Paper — ICCCS",
    desc: "Paper on distributed rate-limiting patterns in multi-tenant SaaS architectures.",
    year: "2021",
    icon: "📄",
  },
  {
    title: "Internal Innovation Award — Zoho",
    desc: "For a CLI tool that reduced onboarding time for new engineers from 3 days to 4 hours.",
    year: "2022",
    icon: "💡",
  },
];

function SkillPill({ label }: { label: string }) {
  return (
    <motion.span
      whileHover={{ scale: 1.05, borderColor: UBE, color: UBE_LIGHT }}
      transition={{ duration: 0.15 }}
      style={{
        display: "inline-block",
        fontFamily: "'DM Mono', monospace",
        fontSize: "0.72rem",
        letterSpacing: "0.04em",
        color: "#9c8878",
        background: "transparent",
        border: `1px solid ${UBE}30`,
        padding: "4px 12px",
        borderRadius: "3px",
        cursor: "default",
        transition: "color 0.15s, border-color 0.15s",
      }}
    >
      {label}
    </motion.span>
  );
}

export function SkillsSection() {
  return (
    <SectionWrapper id="skills">
      <SectionHeading label="03 — The Toolkit" title="Skills & Recognition" accent={UBE} />

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Skills — ube */}
        <motion.div variants={itemVariants} className="lg:col-span-1">
          <div
            className="flex items-center gap-2 mb-6"
            style={{ color: UBE }}
          >
            <Code2 size={16} />
            <span
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.68rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              Technical Skills
            </span>
          </div>
          <div className="flex flex-col gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.75rem",
                    fontWeight: 500,
                    color: UBE_LIGHT,
                    marginBottom: "0.6rem",
                    letterSpacing: "0.04em",
                    opacity: 0.8,
                  }}
                >
                  {category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {items.map((s) => (
                    <SkillPill key={s} label={s} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Certifications — matcha */}
        <motion.div variants={itemVariants}>
          <div
            className="flex items-center gap-2 mb-6"
            style={{ color: MATCHA }}
          >
            <Award size={16} />
            <span
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.68rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              Certifications
            </span>
          </div>
          <div className="flex flex-col gap-4">
            {certifications.map((cert) => (
              <div
                key={cert.title}
                style={{
                  display: "flex",
                  gap: "1rem",
                  padding: "1rem 1.2rem",
                  background: "#171110",
                  border: `1px solid ${MATCHA}20`,
                  borderLeft: `2px solid ${MATCHA}60`,
                  borderRadius: "4px",
                }}
              >
                <span style={{ fontSize: "1.3rem", lineHeight: 1 }}>{cert.badge}</span>
                <div>
                  <p
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.875rem",
                      fontWeight: 500,
                      color: "#f0eae2",
                      marginBottom: "0.2rem",
                    }}
                  >
                    {cert.title}
                  </p>
                  <p
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: "0.67rem",
                      color: MATCHA_LIGHT,
                      letterSpacing: "0.02em",
                      opacity: 0.7,
                    }}
                  >
                    {cert.issuer} · {cert.year}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Achievements — espresso */}
        <motion.div variants={itemVariants}>
          <div
            className="flex items-center gap-2 mb-6"
            style={{ color: ESPRESSO }}
          >
            <Trophy size={16} />
            <span
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.68rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              Achievements
            </span>
          </div>
          <div className="flex flex-col gap-4">
            {achievements.map((ach) => (
              <div
                key={ach.title}
                style={{
                  padding: "1rem 1.2rem",
                  background: "#171110",
                  border: `1px solid ${ESPRESSO}20`,
                  borderLeft: `2px solid ${ESPRESSO}60`,
                  borderRadius: "4px",
                }}
              >
                <div className="flex items-start gap-2 mb-1">
                  <span style={{ fontSize: "1rem" }}>{ach.icon}</span>
                  <p
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.875rem",
                      fontWeight: 500,
                      color: "#f0eae2",
                    }}
                  >
                    {ach.title}
                  </p>
                </div>
                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.8rem",
                    lineHeight: 1.62,
                    color: "#9c8878",
                    marginLeft: "1.5rem",
                    marginBottom: "0.4rem",
                  }}
                >
                  {ach.desc}
                </p>
                <span
                  style={{
                    marginLeft: "1.5rem",
                    fontFamily: "'DM Mono', monospace",
                    fontSize: "0.63rem",
                    color: ESPRESSO_LIGHT,
                    letterSpacing: "0.08em",
                    opacity: 0.8,
                  }}
                >
                  {ach.year}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

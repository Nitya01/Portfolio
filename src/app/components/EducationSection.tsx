import { motion } from "motion/react";
import { GraduationCap } from "lucide-react";
import { SectionWrapper, SectionHeading, itemVariants } from "./SectionWrapper";

const MATCHA = "#7fa86b";
const MATCHA_LIGHT = "#a8d190";

const education = [
  {
    degree: "Master of Science in Computer Science",
    institution: "Anna University, Chennai",
    period: "2017 — 2019",
    grade: "CGPA 9.1 / 10",
    highlights: [
      "Specialisation in Distributed Systems & Cloud Computing",
      "Thesis: 'Adaptive Rate Limiting Strategies in Multi-Tenant SaaS Environments'",
      "Best Outgoing Student Award — Department of CS&E",
    ],
  },
  {
    degree: "Bachelor of Engineering in Computer Science",
    institution: "SSN College of Engineering, Chennai",
    period: "2013 — 2017",
    grade: "CGPA 8.8 / 10",
    highlights: [
      "Final year project on real-time emotion detection using CNNs",
      "Organised TechFest 'Innovate 2016' — 1,200+ participants",
      "Member of the Open Source Club and Robotics Society",
    ],
  },
];

export function EducationSection() {
  return (
    <SectionWrapper id="education">
      <SectionHeading label="04 — The Academy" title="Education" accent={MATCHA} />

      <div className="flex flex-col gap-8">
        {education.map((edu, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            style={{
              display: "grid",
              gridTemplateColumns: "auto 1fr",
              gap: "2rem",
              padding: "2rem",
              background: "#171110",
              border: "1px solid rgba(255,255,255,0.04)",
              borderTop: `2px solid ${MATCHA}50`,
              borderRadius: "4px",
            }}
          >
            {/* Icon column */}
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "4px",
                background: `${MATCHA}15`,
                border: `1px solid ${MATCHA}30`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <GraduationCap size={22} color={MATCHA} />
            </div>

            {/* Content */}
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <h3
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontWeight: 600,
                      fontSize: "1.2rem",
                      color: "#f0eae2",
                      marginBottom: "0.25rem",
                    }}
                  >
                    {edu.degree}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.9rem",
                      color: MATCHA_LIGHT,
                      fontWeight: 500,
                      opacity: 0.85,
                    }}
                  >
                    {edu.institution}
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
                    {edu.period}
                  </span>
                  <span
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: "0.67rem",
                      color: MATCHA,
                      letterSpacing: "0.05em",
                      background: `${MATCHA}12`,
                      border: `1px solid ${MATCHA}30`,
                      padding: "2px 8px",
                      borderRadius: "2px",
                    }}
                  >
                    {edu.grade}
                  </span>
                </div>
              </div>

              <ul style={{ paddingLeft: 0, listStyle: "none" }}>
                {edu.highlights.map((h, j) => (
                  <li
                    key={j}
                    className="flex gap-3 mb-2"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.875rem",
                      lineHeight: 1.68,
                      color: "#9c8878",
                    }}
                  >
                    <span style={{ color: MATCHA, marginTop: "0.55rem", fontSize: "0.4rem", flexShrink: 0 }}>◆</span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}

import { motion } from "motion/react";
import { ExternalLink, Newspaper, BookOpen, Radio } from "lucide-react";
import { SectionWrapper, SectionHeading, itemVariants } from "./SectionWrapper";

const UBE = "#9b7fc7";
const UBE_LIGHT = "#c4a8e8";
const MATCHA = "#7fa86b";
const ESPRESSO = "#c47a3a";

const publications = [
  {
    type: "paper",
    icon: <BookOpen size={15} />,
    label: "Research Paper",
    title: "Adaptive Rate Limiting in Multi-Tenant SaaS: A Distributed Systems Approach",
    venue: "IEEE International Conference on Cloud Computing Systems (ICCCS 2021)",
    year: "2021",
    abstract:
      "Proposes a token-bucket variant with tenant-aware fairness queuing that reduces P99 latency by 41% under burst traffic while maintaining SLA guarantees.",
    link: "#",
  },
  {
    type: "paper",
    icon: <BookOpen size={15} />,
    label: "Research Paper",
    title: "Accessibility-First Component Libraries: Patterns and Anti-Patterns in React Ecosystems",
    venue: "ACM CHI Conference on Human Factors — Extended Abstracts",
    year: "2022",
    abstract:
      "A systematic review of ARIA implementation patterns in 40 open-source React component libraries, with actionable guidelines for maintainers.",
    link: "#",
  },
  {
    type: "article",
    icon: <Newspaper size={15} />,
    label: "Article",
    title: "Why Your Microservices Are Making You Miserable (And How to Fix It)",
    venue: "The Register · Dev Perspectives",
    year: "2023",
    abstract:
      "A candid look at the operational overhead of microservices for product teams under 50 engineers, and a case for the 'micro-monolith' pattern.",
    link: "#",
  },
  {
    type: "feature",
    icon: <Radio size={15} />,
    label: "Media Feature",
    title: "Next-Gen Chennai Techies Redefining India's SaaS Landscape",
    venue: "YourStory · Tech Edition",
    year: "2023",
    abstract:
      "Featured as one of 12 engineers under 30 from Chennai driving product innovation at global SaaS companies.",
    link: "#",
  },
  {
    type: "article",
    icon: <Newspaper size={15} />,
    label: "Technical Blog",
    title: "Building a Zero-Downtime Deploy Pipeline with GitHub Actions and AWS Lambda",
    venue: "Dev.to · Featured Post (8.2k reads)",
    year: "2022",
    abstract:
      "Step-by-step walkthrough of a blue-green deployment strategy using Lambda aliases, verified across 3 production services.",
    link: "#",
  },
];

const typeColor: Record<string, string> = {
  paper: UBE,
  article: MATCHA,
  feature: ESPRESSO,
};

export function PublicationsSection() {
  return (
    <SectionWrapper id="publications">
      <SectionHeading label="05 — Published Works" title="Publications & Features" accent={UBE} />

      <div className="flex flex-col gap-5">
        {publications.map((pub, i) => (
          <motion.a
            key={i}
            href={pub.link}
            target="_blank"
            rel="noopener noreferrer"
            variants={itemVariants}
            whileHover={{ x: 5 }}
            transition={{ duration: 0.2 }}
            style={{
              display: "block",
              padding: "1.5rem 1.8rem",
              background: "#171110",
              border: "1px solid rgba(255,255,255,0.04)",
              borderLeft: `3px solid ${typeColor[pub.type]}80`,
              borderRadius: "4px",
              textDecoration: "none",
              cursor: "pointer",
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div style={{ flex: 1 }}>
                {/* Type badge */}
                <div className="flex items-center gap-2 mb-2">
                  <span style={{ color: typeColor[pub.type] }}>{pub.icon}</span>
                  <span
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: "0.64rem",
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: typeColor[pub.type],
                    }}
                  >
                    {pub.label}
                  </span>
                  <span
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: "0.64rem",
                      color: "#9c8878",
                    }}
                  >
                    · {pub.year}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontWeight: 600,
                    fontSize: "1.1rem",
                    color: "#f0eae2",
                    lineHeight: 1.38,
                    marginBottom: "0.4rem",
                  }}
                >
                  {pub.title}
                </h3>

                <p
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: "0.68rem",
                    color: "#9c8878",
                    letterSpacing: "0.01em",
                    marginBottom: "0.75rem",
                  }}
                >
                  {pub.venue}
                </p>

                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.855rem",
                    lineHeight: 1.67,
                    color: "#9c8878",
                  }}
                >
                  {pub.abstract}
                </p>
              </div>

              <ExternalLink size={15} color={UBE_LIGHT} style={{ flexShrink: 0, marginTop: "2px", opacity: 0.5 }} />
            </div>
          </motion.a>
        ))}
      </div>
    </SectionWrapper>
  );
}

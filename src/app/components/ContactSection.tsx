import { useState } from "react";
import { motion } from "motion/react";
import { Github, Linkedin, Twitter, Mail, Send, MapPin } from "lucide-react";
import { SectionWrapper, SectionHeading, itemVariants } from "./SectionWrapper";

const UBE = "#9b7fc7";
const UBE_LIGHT = "#c4a8e8";
const ESPRESSO = "#c47a3a";
const ESPRESSO_LIGHT = "#e8a855";

const socials = [
  { icon: <Github size={18} />, label: "GitHub", handle: "@arjunkrishna", href: "#", accent: UBE },
  { icon: <Linkedin size={18} />, label: "LinkedIn", handle: "arjun-krishnamurthy", href: "#", accent: UBE },
  { icon: <Twitter size={18} />, label: "Twitter / X", handle: "@arjunkrishna_dev", href: "#", accent: UBE },
  { icon: <Mail size={18} />, label: "Email", handle: "arjun@example.dev", href: "mailto:arjun@example.dev", accent: ESPRESSO },
];

export function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "#171110",
    border: "1px solid rgba(155,127,199,0.18)",
    borderRadius: "4px",
    padding: "0.75rem 1rem",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.875rem",
    color: "#f0eae2",
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <SectionWrapper id="contact">
      <SectionHeading label="06 — Let's Talk" title="Get in Touch" accent={ESPRESSO} />

      <div className="grid md:grid-cols-2 gap-16 items-start">
        {/* Left — copy + socials */}
        <motion.div variants={itemVariants}>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "1.05rem",
              lineHeight: 1.88,
              color: "#cdc4ba",
              marginBottom: "0.75rem",
            }}
          >
            Whether you want to talk about a product idea, a collab, or just debate which Mani Ratnam film
            is the greatest — I'm all ears.
          </p>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "1.05rem",
              lineHeight: 1.88,
              color: "#9c8878",
              marginBottom: "2.5rem",
            }}
          >
            I usually respond within 24 hours. Best reached over email, but the DMs are open too.
          </p>

          <div
            className="flex items-center gap-2 mb-5"
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.68rem",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#9c8878",
            }}
          >
            <MapPin size={12} color={ESPRESSO} />
            Chennai, Tamil Nadu, India · Open to Remote
          </div>

          <div className="flex flex-col gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
                style={{
                  textDecoration: "none",
                  padding: "0.75rem 1rem",
                  background: "#171110",
                  border: `1px solid ${s.accent}18`,
                  borderRadius: "4px",
                  transition: "border-color 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.borderColor = `${s.accent}45`)
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.borderColor = `${s.accent}18`)
                }
              >
                <span style={{ color: s.accent }}>{s.icon}</span>
                <div>
                  <p
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.8rem",
                      fontWeight: 500,
                      color: "#f0eae2",
                      marginBottom: "1px",
                    }}
                  >
                    {s.label}
                  </p>
                  <p
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: "0.67rem",
                      color: "#9c8878",
                    }}
                  >
                    {s.handle}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right — contact form */}
        <motion.div variants={itemVariants}>
          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{
                padding: "3rem 2rem",
                textAlign: "center",
                background: "#171110",
                border: `1px solid ${UBE}25`,
                borderRadius: "4px",
              }}
            >
              <p style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>☕</p>
              <h3
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: 600,
                  fontSize: "1.5rem",
                  color: "#f0eae2",
                  marginBottom: "0.5rem",
                }}
              >
                Message sent!
              </h3>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.9rem",
                  color: "#9c8878",
                }}
              >
                I'll get back to you over a filter coffee. Patience is a virtue.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
              {["name", "email", "message"].map((field) => (
                <div key={field}>
                  <label
                    htmlFor={field}
                    style={{
                      display: "block",
                      fontFamily: "'DM Mono', monospace",
                      fontSize: "0.66rem",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "#9c8878",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {field.charAt(0).toUpperCase() + field.slice(1)}
                  </label>
                  {field === "message" ? (
                    <textarea
                      id={field}
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="What's on your mind?"
                      style={{ ...inputStyle, resize: "vertical" }}
                      onFocus={(e) => ((e.currentTarget as HTMLElement).style.borderColor = `${UBE}70`)}
                      onBlur={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "rgba(155,127,199,0.18)")}
                    />
                  ) : (
                    <input
                      id={field}
                      type={field === "email" ? "email" : "text"}
                      required
                      value={form[field as "name" | "email"]}
                      onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                      placeholder={field === "email" ? "your@email.com" : "Your name"}
                      style={inputStyle}
                      onFocus={(e) => ((e.currentTarget as HTMLElement).style.borderColor = `${UBE}70`)}
                      onBlur={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "rgba(155,127,199,0.18)")}
                    />
                  )}
                </div>
              ))}
              <button
                type="submit"
                className="flex items-center justify-center gap-2"
                style={{
                  background: UBE,
                  color: "#0c0908",
                  border: "none",
                  borderRadius: "4px",
                  padding: "0.85rem 1.5rem",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  cursor: "pointer",
                  transition: "background 0.2s, transform 0.15s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = UBE_LIGHT;
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = UBE;
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                }}
              >
                <Send size={15} />
                Send Message
              </button>
            </form>
          )}
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div
        variants={itemVariants}
        className="mt-24 pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
        style={{ borderTop: "1px solid rgba(155,127,199,0.1)" }}
      >
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic",
            fontSize: "1.05rem",
            color: "#9c8878",
          }}
        >
          "நிறைகுடம் தளும்பாது." — A full vessel does not make noise.
        </p>
        <p
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "0.67rem",
            color: "#9c8878",
            letterSpacing: "0.08em",
          }}
        >
          © {new Date().getFullYear()} Arjun Krishnamurthy
        </p>
      </motion.div>
    </SectionWrapper>
  );
}

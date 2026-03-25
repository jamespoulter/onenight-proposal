"use client";

import { useState, useEffect } from "react";
import BlurFade from "@/components/magicui/blur-fade";
import { Marquee } from "@/components/magicui/marquee";
import { BorderBeam } from "@/components/magicui/border-beam";
import ShimmerButton from "@/components/magicui/shimmer-button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const ACCENT = "#B8960C";

const svgLogos = [
  { name: "LEGO",       src: "https://cdn.simpleicons.org/lego/ffffff" },
  { name: "Apple",      src: "https://cdn.simpleicons.org/apple/ffffff" },
  { name: "Nike",       src: "https://cdn.simpleicons.org/nike/ffffff" },
  { name: "WhatsApp",   src: "https://cdn.simpleicons.org/whatsapp/ffffff" },
  { name: "Google",     src: "https://cdn.simpleicons.org/google/ffffff" },
  { name: "Meta",       src: "https://cdn.simpleicons.org/meta/ffffff" },
  { name: "Amazon",     src: "https://cdn.simpleicons.org/amazon/ffffff" },
  { name: "Salesforce", src: "https://cdn.simpleicons.org/salesforce/ffffff" },
  { name: "DeepMind",   src: "https://cdn.simpleicons.org/googledeepmind/ffffff" },
];

const textCompanies = ["BCG", "Bain", "AT&T"];

const services = [
  {
    label: "Positioning",
    desc: "Define what you stand for and how you are understood.",
  },
  {
    label: "Brand",
    desc: "Build clarity across products, audiences, and markets.",
  },
  {
    label: "Go-to-market",
    desc: "Enter and expand with traction and credibility.",
  },
  {
    label: "AI and systems",
    desc: "Make the right calls on AI, technology, and long-term infrastructure.",
  },
  {
    label: "Culture and next generation",
    desc: "Stay relevant to the people shaping what comes next.",
  },
];

const howItems = [
  {
    label: "Situation framing",
    desc: "We map the real problem, not just the visible one.",
  },
  {
    label: "System mapping",
    desc: "We identify the forces across markets, culture, and power.",
  },
  {
    label: "Decision design",
    desc: "We clarify options, tradeoffs, and second-order effects.",
  },
  {
    label: "Trusted activation",
    desc: "We bring in the right operators — powered with AI, not generic advisors.",
  },
];

const clientTypes = [
  "Global brands",
  "Technology companies",
  "Founder and family-led businesses",
  "Institutions and governments",
];

const institutions = [
  "Stanford",
  "Berkeley",
  "Harvard",
  "Kellogg",
  "HEC Paris",
  "University of AI Abu Dhabi",
];

const events = [
  "Milken Institute",
  "Forbes",
  "CES",
  "SXSW",
  "TOKEN2049",
  "Public Investment Fund",
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.7);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div style={{ background: "#000000", minHeight: "100vh" }}>
      {/* ── NAV ───────────────────────────────────────────────────────────── */}
      <nav
        style={{
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          background: "rgba(0,0,0,0.85)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          position: "sticky",
          top: 0,
          zIndex: 50,
          transition: "box-shadow 0.4s ease",
          boxShadow: scrolled ? "0 1px 0 rgba(255,255,255,0.05)" : "none",
        }}
      >
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            padding: "0 24px",
            height: "56px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 700,
              fontSize: "13px",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "#FAFAFA",
            }}
          >
            CRUX
          </span>
          <a
            href="mailto:contact@cruxadvisory.com"
            className="cta-link"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "12px",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "rgba(250,250,250,0.6)",
              textDecoration: "none",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#FAFAFA")}
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "rgba(250,250,250,0.6)")
            }
          >
            Request conversation <span className="cta-arrow">→</span>
          </a>
        </div>
      </nav>

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "0 24px",
          position: "relative",
          background: "#000",
        }}
      >
        <div>
          <BlurFade delay={0.1} inView>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "11px",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "rgba(250,250,250,0.35)",
                marginBottom: "40px",
              }}
            >
              Positioning. Markets. AI.
            </p>
          </BlurFade>

          <BlurFade delay={0.2} inView>
            <h1
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 800,
                fontSize: "clamp(80px, 20vw, 22rem)",
                letterSpacing: "0.05em",
                color: "#FAFAFA",
                marginBottom: "0px",
                lineHeight: 0.92,
                userSelect: "none",
              }}
            >
              CRUX
            </h1>
          </BlurFade>

          <BlurFade delay={0.4} inView>
            <p
              style={{
                fontFamily: "var(--font-serif)",
                fontStyle: "italic",
                fontSize: "clamp(20px, 2.8vw, 28px)",
                color: "rgba(250,250,250,0.55)",
                maxWidth: "640px",
                marginTop: "32px",
                marginBottom: "32px",
                lineHeight: 1.35,
              }}
            >
              Strategic advisory for brands and institutions shaping what&apos;s next.
            </p>
          </BlurFade>

          <BlurFade delay={0.5} inView>
            <div
              style={{
                width: "64px",
                height: "1px",
                background: "rgba(250,250,250,0.15)",
                margin: "0 auto 32px",
              }}
            />
          </BlurFade>

          <BlurFade delay={0.6} inView>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "17px",
                color: "rgba(250,250,250,0.45)",
                maxWidth: "520px",
                lineHeight: 1.8,
                marginBottom: "48px",
              }}
            >
              Crux is a private, invite-only advisory.
              <br />
              We work with a small number of leaders each year on high-stakes
              decisions across positioning, markets, and AI.
            </p>
          </BlurFade>

          <BlurFade delay={0.7} inView>
            <a
              href="mailto:contact@cruxadvisory.com"
              className="cta-link"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "12px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(250,250,250,0.6)",
                textDecoration: "none",
                display: "inline-block",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#FAFAFA")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "rgba(250,250,250,0.6)")
              }
            >
              Request conversation <span className="cta-arrow">→</span>
            </a>
          </BlurFade>
        </div>

        <p
          style={{
            position: "absolute",
            bottom: "48px",
            fontFamily: "var(--font-sans)",
            fontSize: "11px",
            letterSpacing: "0.2em",
            color: "rgba(250,250,250,0.18)",
          }}
        >
          contact@cruxadvisory.com
        </p>
      </section>

      <Separator />

      {/* ── WHAT WE DO ─────────────────────────────────────────────────── */}
      <section style={{ padding: "140px 24px" }}>
        <div style={{ maxWidth: "960px", margin: "0 auto" }}>
          <BlurFade delay={0.1} inView>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "11px",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "rgba(250,250,250,0.3)",
                marginBottom: "48px",
              }}
            >
              What we do
            </p>
          </BlurFade>

          <div
            className="services-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "1px",
            }}
          >
            {services.map((item, i) => (
              <BlurFade key={item.label} delay={0.15 + i * 0.1} inView>
                <Card
                  className="group relative overflow-hidden transition-colors duration-400 hover:border-white/[0.12]"
                  style={{
                    gridColumn: i === 4 ? "1 / -1" : undefined,
                    padding: "clamp(28px, 4vw, 48px)",
                    minHeight: "200px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                  }}
                >
                  <BorderBeam
                    size={250}
                    duration={12}
                    delay={i * 2}
                    colorFrom="rgba(184, 150, 12, 0.4)"
                    colorTo="rgba(255, 255, 255, 0)"
                  />
                  <p
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "11px",
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: ACCENT,
                      opacity: 0.85,
                      marginBottom: "12px",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontWeight: 700,
                      fontSize: "clamp(18px, 2.2vw, 24px)",
                      color: "#FAFAFA",
                      marginBottom: "10px",
                    }}
                  >
                    {item.label}
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "14px",
                      color: "rgba(250,250,250,0.55)",
                      lineHeight: 1.65,
                      maxWidth: "420px",
                    }}
                  >
                    {item.desc}
                  </p>
                </Card>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      <Separator />

      {/* ── HOW WE WORK ────────────────────────────────────────────────── */}
      <section style={{ padding: "140px 24px" }}>
        <div style={{ maxWidth: "960px", margin: "0 auto" }}>
          <BlurFade delay={0.1} inView>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "11px",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "rgba(250,250,250,0.3)",
                marginBottom: "32px",
              }}
            >
              How we work
            </p>
          </BlurFade>

          <BlurFade delay={0.2} inView>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "22px",
                color: "rgba(250,250,250,0.75)",
                lineHeight: 1.7,
                maxWidth: "560px",
                marginBottom: "56px",
              }}
            >
              A small group of operators who have built at scale across
              technology, culture, and capital.
            </p>
          </BlurFade>

          {/* Logo strip — Marquee */}
          <BlurFade delay={0.3} inView>
            <div style={{ marginBottom: "80px" }}>
              <Marquee
                pauseOnHover
                className="[--duration:35s] [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
                gap="3rem"
              >
                {svgLogos.map((logo) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={logo.name}
                    src={logo.src}
                    alt={logo.name}
                    height={22}
                    className="logo-item"
                    style={{
                      height: "22px",
                      width: "auto",
                      opacity: 0.3,
                      filter: "grayscale(100%)",
                      flexShrink: 0,
                    }}
                  />
                ))}
                {textCompanies.map((name) => (
                  <span
                    key={name}
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "12px",
                      letterSpacing: "0.15em",
                      color: "rgba(250,250,250,0.22)",
                      textTransform: "uppercase",
                      flexShrink: 0,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {name}
                  </span>
                ))}
              </Marquee>
            </div>
          </BlurFade>

          {/* Process sub-header */}
          <BlurFade delay={0.35} inView>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "11px",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "rgba(250,250,250,0.25)",
                marginBottom: "48px",
              }}
            >
              How Crux works
            </p>
          </BlurFade>

          <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
            {howItems.map((item, i) => (
              <BlurFade key={item.label} delay={0.4 + i * 0.1} inView>
                <div style={{ position: "relative", paddingLeft: "0" }}>
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      top: "-0.25em",
                      right: "0",
                      fontFamily: "var(--font-sans)",
                      fontWeight: 800,
                      fontSize: "clamp(80px, 12vw, 140px)",
                      lineHeight: 1,
                      color: "#FAFAFA",
                      opacity: 0.04,
                      userSelect: "none",
                      letterSpacing: "-0.04em",
                      pointerEvents: "none",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "13px",
                      fontWeight: 600,
                      color: "#FAFAFA",
                      letterSpacing: "0.05em",
                      textTransform: "uppercase",
                      marginBottom: "10px",
                    }}
                  >
                    {item.label}
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "18px",
                      color: "rgba(250,250,250,0.55)",
                      lineHeight: 1.7,
                      maxWidth: "540px",
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      <Separator />

      {/* ── WHO WE WORK WITH ──────────────────────────────────────────── */}
      <section style={{ padding: "140px 24px" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <BlurFade delay={0.1} inView>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "11px",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "rgba(250,250,250,0.3)",
                marginBottom: "48px",
              }}
            >
              Who we work with
            </p>
          </BlurFade>

          <BlurFade delay={0.2} inView>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "16px",
                color: "rgba(250,250,250,0.4)",
                letterSpacing: "0.05em",
                marginBottom: "24px",
              }}
            >
              A small number of:
            </p>
          </BlurFade>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              marginBottom: "64px",
            }}
          >
            {clientTypes.map((type, i) => (
              <BlurFade key={type} delay={0.25 + i * 0.08} inView>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "20px",
                    color: "rgba(250,250,250,0.8)",
                    lineHeight: 1.5,
                  }}
                >
                  {type}
                </p>
              </BlurFade>
            ))}
          </div>

          <BlurFade delay={0.6} inView>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "11px",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "rgba(250,250,250,0.25)",
                marginBottom: "24px",
              }}
            >
              With engagements across
            </p>
          </BlurFade>

          <BlurFade delay={0.7} inView>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                gap: "16px 64px",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "13px",
                  color: "rgba(250,250,250,0.28)",
                  letterSpacing: "0.08em",
                  lineHeight: 2,
                }}
              >
                {institutions.join(" · ")}
              </p>
              <p
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "13px",
                  color: "rgba(250,250,250,0.28)",
                  letterSpacing: "0.08em",
                  lineHeight: 2,
                }}
              >
                {events.join(" · ")}
              </p>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* ── SELECTIVITY ───────────────────────────────────────────────── */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }} />

      <section style={{ padding: "208px 24px" }}>
        <div
          style={{ maxWidth: "680px", margin: "0 auto", textAlign: "center" }}
        >
          <BlurFade delay={0.1} inView>
            <p
              style={{
                fontFamily: "var(--font-serif)",
                fontStyle: "italic",
                fontSize: "clamp(22px, 2.8vw, 29px)",
                color: "rgba(250,250,250,0.65)",
                lineHeight: 1.65,
                marginBottom: "20px",
              }}
            >
              We take on a few engagements each year.
            </p>
          </BlurFade>
          <BlurFade delay={0.3} inView>
            <p
              style={{
                fontFamily: "var(--font-serif)",
                fontStyle: "italic",
                fontSize: "clamp(22px, 2.8vw, 29px)",
                color: "rgba(250,250,250,0.65)",
                lineHeight: 1.65,
              }}
            >
              Work begins through introduction.
            </p>
          </BlurFade>
        </div>
      </section>

      {/* ── CONTACT / CTA ──────────────────────────────────────────────── */}
      <section style={{ background: "#0A0A0A", padding: "160px 24px" }}>
        <div
          style={{ maxWidth: "680px", margin: "0 auto", textAlign: "center" }}
        >
          <BlurFade delay={0.1} inView>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 700,
                fontSize: "13px",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "#FAFAFA",
                marginBottom: "16px",
              }}
            >
              CRUX
            </p>
          </BlurFade>

          <BlurFade delay={0.2} inView>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "16px",
                color: "rgba(250,250,250,0.4)",
                marginBottom: "56px",
                letterSpacing: "0.02em",
              }}
            >
              A strategic advisory for consequential decisions.
            </p>
          </BlurFade>

          <BlurFade delay={0.3} inView>
            <div style={{ marginBottom: "32px" }}>
              <a
                href="mailto:contact@cruxadvisory.com"
                style={{ textDecoration: "none" }}
              >
                <ShimmerButton
                  shimmerColor="rgba(184, 150, 12, 0.15)"
                  shimmerDuration="3s"
                  className="mx-auto text-xs tracking-[0.2em] uppercase text-white/70"
                >
                  Request conversation
                </ShimmerButton>
              </a>
            </div>
          </BlurFade>

          <BlurFade delay={0.4} inView>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "13px",
                color: "rgba(250,250,250,0.25)",
                letterSpacing: "0.1em",
                marginTop: "24px",
              }}
            >
              contact@cruxadvisory.com
            </p>
          </BlurFade>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────────────── */}
      <footer
        style={{
          borderTop: "1px solid rgba(255,255,255,0.05)",
          padding: "24px",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "11px",
            color: "rgba(250,250,250,0.15)",
            letterSpacing: "0.1em",
          }}
        >
          © {new Date().getFullYear()} CRUX Advisory
        </p>
      </footer>
    </div>
  );
}

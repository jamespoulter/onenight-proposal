"use client";

import { useEffect, useRef, useState } from "react";

function useInViewAnimation(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in-view");
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}

const ACCENT = "#B8960C";

// Logo opacity cycle — feels like memory, not a brag wall
const LOGO_OPACITIES = [0.22, 0.35, 0.28, 0.40, 0.25, 0.32, 0.20];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const problemRef = useInViewAnimation();
  const whatWeDoRef = useInViewAnimation();
  const engageRef = useInViewAnimation();
  const howRef = useInViewAnimation();
  const whoRef = useInViewAnimation();
  const beenRef = useInViewAnimation();
  const selectivityRef = useInViewAnimation();
  const ctaRef = useInViewAnimation();

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (heroRef.current) {
      heroRef.current.classList.add("in-view");
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.7);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const logos = [
    { name: "apple", slug: "apple" },
    { name: "nike", slug: "nike" },
    { name: "meta", slug: "meta" },
    { name: "google", slug: "google" },
    { name: "amazon", slug: "amazon" },
    { name: "salesforce", slug: "salesforce" },
    { name: "deepmind", slug: "googledeepmind" },
  ];

  const textCompanies = "BCG · Bain · AT&T · LEGO";

  const engageItems = [
    "Entering a new market with geopolitical complexity",
    "Navigating AI, platform, or regulatory shifts",
    "Repositioning a brand during cultural transition",
    "Structuring capital across regions or belief systems",
    "High-stakes partnerships or acquisitions",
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
          /* faint radial depth — not a glow, just presence */
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(30,30,30,0.8) 0%, #000 70%)",
        }}
      >
        <div ref={heroRef} className="in-view">
          <p
            className="animate-fade-up animate-fade-up-1"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "11px",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "rgba(250,250,250,0.35)",
              marginBottom: "40px",
            }}
          >
            Strategic Advisory
          </p>

          {/* CRUX wordmark — per-letter stagger, near-viewport width */}
          <h1
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 800,
              /* clamp from ~72px up to full-bleed on wide screens */
              fontSize: "clamp(80px, 20vw, 22rem)",
              letterSpacing: "0.05em",
              color: "#FAFAFA",
              marginBottom: "0px",
              lineHeight: 0.92,
              userSelect: "none",
            }}
            aria-label="CRUX"
          >
            <span className="crux-letter crux-letter-1">C</span>
            <span className="crux-letter crux-letter-2">R</span>
            <span className="crux-letter crux-letter-3">U</span>
            <span className="crux-letter crux-letter-4">X</span>
          </h1>

          <p
            className="animate-fade-up animate-fade-up-3"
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

          <div
            className="animate-fade-up animate-fade-up-4"
            style={{
              width: "64px",
              height: "1px",
              background: "rgba(250,250,250,0.15)",
              margin: "0 auto 32px",
            }}
          />

          <p
            className="animate-fade-up animate-fade-up-5"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "18px",
              color: "rgba(250,250,250,0.45)",
              maxWidth: "480px",
              lineHeight: 1.7,
              marginBottom: "48px",
            }}
          >
            We work with leaders navigating moments where capital, technology,
            and culture collide.
          </p>

          <a
            href="mailto:contact@cruxadvisory.com"
            className="animate-fade-up animate-fade-up-6 cta-link"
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

      {/* ── SECTION RULE ────────────────────────────────────────────────── */}
      <hr style={{ border: "none", borderTop: "1px solid rgba(255,255,255,0.06)", margin: 0 }} />

      {/* ── THE PROBLEM ────────────────────────────────────────────────── */}
      <section style={{ padding: "128px 24px" }}>
        <div
          ref={problemRef}
          className="in-view"
          style={{ maxWidth: "680px", margin: "0 auto" }}
        >
          <p
            className="animate-fade-up animate-fade-up-1"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "20px",
              color: "rgba(250,250,250,0.75)",
              lineHeight: 1.8,
              marginBottom: "24px",
            }}
          >
            Most advisory firms specialise in one layer.
            <br />
            Strategy. Brand. Capital. Policy.
          </p>

          <p
            className="animate-fade-up animate-fade-up-2"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "20px",
              color: "rgba(250,250,250,0.55)",
              lineHeight: 1.8,
              marginBottom: "24px",
            }}
          >
            But today&apos;s decisions don&apos;t sit in one layer.
          </p>

          {/* Monospace staccato lines — typed feeling */}
          <div
            className="animate-fade-up animate-fade-up-3"
            style={{ marginBottom: "40px" }}
          >
            <p
              style={{
                fontFamily: "'Courier New', Courier, monospace",
                fontSize: "17px",
                color: "rgba(250,250,250,0.6)",
                lineHeight: 2,
                letterSpacing: "0.01em",
              }}
            >
              A product decision becomes geopolitical.
            </p>
            <p
              style={{
                fontFamily: "'Courier New', Courier, monospace",
                fontSize: "17px",
                color: "rgba(250,250,250,0.6)",
                lineHeight: 2,
                letterSpacing: "0.01em",
              }}
            >
              A capital decision becomes cultural.
            </p>
            <p
              style={{
                fontFamily: "'Courier New', Courier, monospace",
                fontSize: "17px",
                color: "rgba(250,250,250,0.6)",
                lineHeight: 2,
                letterSpacing: "0.01em",
              }}
            >
              A brand decision becomes existential.
            </p>
          </div>

          <div
            className="animate-fade-up animate-fade-up-4"
            style={{
              borderLeft: `2px solid ${ACCENT}`,
              paddingLeft: "24px",
              marginBottom: "40px",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "22px",
                color: "#FAFAFA",
                lineHeight: 1.7,
                fontWeight: 500,
              }}
            >
              Most important decisions don&apos;t fail from lack of intelligence.
              <br />
              They fail from lack of clarity across systems.
            </p>
          </div>

          <p
            className="animate-fade-up animate-fade-up-5"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "20px",
              color: "#FAFAFA",
              lineHeight: 1.8,
              fontWeight: 600,
            }}
          >
            Crux exists for leaders operating at that edge.
          </p>
        </div>
      </section>

      <hr style={{ border: "none", borderTop: "1px solid rgba(255,255,255,0.06)", margin: 0 }} />

      {/* ── WHAT WE DO ─────────────────────────────────────────────────── */}
      <section style={{ padding: "128px 24px" }}>
        <div
          ref={whatWeDoRef}
          className="in-view"
          style={{ maxWidth: "960px", margin: "0 auto" }}
        >
          <p
            className="animate-fade-up animate-fade-up-1"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "11px",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "rgba(250,250,250,0.3)",
              marginBottom: "48px",
              fontVariant: "small-caps",
            }}
          >
            What we do
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))",
              gap: "40px 64px",
            }}
          >
            {[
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
            ].map((item, i) => (
              <div
                key={item.label}
                className={`animate-fade-up animate-fade-up-${i + 2}`}
              >
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "16px",
                    fontWeight: 600,
                    color: "#FAFAFA",
                    marginBottom: "8px",
                  }}
                >
                  {item.label}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "16px",
                    color: "rgba(250,250,250,0.45)",
                    lineHeight: 1.6,
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr style={{ border: "none", borderTop: "1px solid rgba(255,255,255,0.06)", margin: 0 }} />

      {/* ── WHERE WE ENGAGE ────────────────────────────────────────────── */}
      <section style={{ padding: "128px 24px" }}>
        <div
          ref={engageRef}
          className="in-view"
          style={{ maxWidth: "760px", margin: "0 auto" }}
        >
          <p
            className="animate-fade-up animate-fade-up-1"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "11px",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "rgba(250,250,250,0.3)",
              marginBottom: "48px",
              fontVariant: "small-caps",
            }}
          >
            Where we engage
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {engageItems.map((item, i) => (
              <div
                key={i}
                className={`animate-fade-up animate-fade-up-${i + 2}`}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "20px",
                  /* alternating stagger: odd → 2rem, even → 5rem */
                  paddingLeft: i % 2 === 0 ? "2rem" : "5rem",
                }}
              >
                <span
                  style={{
                    color: ACCENT,
                    fontFamily: "var(--font-sans)",
                    fontSize: "18px",
                    lineHeight: 1.6,
                    flexShrink: 0,
                  }}
                >
                  →
                </span>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "18px",
                    color: "rgba(250,250,250,0.8)",
                    lineHeight: 1.6,
                  }}
                >
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr style={{ border: "none", borderTop: "1px solid rgba(255,255,255,0.06)", margin: 0 }} />

      {/* ── HOW WE WORK ────────────────────────────────────────────────── */}
      <section style={{ padding: "128px 24px" }}>
        <div
          ref={howRef}
          className="in-view"
          style={{ maxWidth: "760px", margin: "0 auto" }}
        >
          <p
            className="animate-fade-up animate-fade-up-1"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "11px",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "rgba(250,250,250,0.3)",
              marginBottom: "48px",
              fontVariant: "small-caps",
            }}
          >
            How we work
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
            {howItems.map((item, i) => (
              <div
                key={item.label}
                className={`animate-fade-up animate-fade-up-${i + 2}`}
                style={{ position: "relative", paddingLeft: "0" }}
              >
                {/* Ghost step number — barely visible, behind */}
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
            ))}
          </div>
        </div>
      </section>

      <hr style={{ border: "none", borderTop: "1px solid rgba(255,255,255,0.06)", margin: 0 }} />

      {/* ── WHO WE ARE ─────────────────────────────────────────────────── */}
      <section style={{ padding: "128px 24px" }}>
        <div
          ref={whoRef}
          className="in-view"
          style={{ maxWidth: "960px", margin: "0 auto" }}
        >
          <p
            className="animate-fade-up animate-fade-up-1"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "11px",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "rgba(250,250,250,0.3)",
              marginBottom: "32px",
              fontVariant: "small-caps",
            }}
          >
            Who we are
          </p>

          <p
            className="animate-fade-up animate-fade-up-2"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "22px",
              color: "rgba(250,250,250,0.75)",
              lineHeight: 1.7,
              maxWidth: "560px",
              marginBottom: "64px",
            }}
          >
            A small group of operators who have built at scale across technology,
            culture, and capital.
          </p>

          {/* Logo strip — memory, not a brag wall */}
          <div
            className="animate-fade-up animate-fade-up-3"
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "52px",
            }}
          >
            {logos.map((logo, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={logo.slug}
                src={`https://cdn.simpleicons.org/${logo.slug}/ffffff`}
                alt={logo.name}
                height={22}
                className="logo-item"
                style={{
                  height: "22px",
                  width: "auto",
                  opacity: LOGO_OPACITIES[i % LOGO_OPACITIES.length],
                  filter: "grayscale(100%)",
                }}
              />
            ))}

            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "12px",
                letterSpacing: "0.15em",
                color: "rgba(250,250,250,0.20)",
                textTransform: "uppercase",
              }}
            >
              {textCompanies}
            </span>
          </div>
        </div>
      </section>

      {/* ── WHERE WE'VE BEEN ───────────────────────────────────────────── */}
      <section style={{ padding: "96px 24px" }}>
        <div
          ref={beenRef}
          className="in-view"
          style={{ maxWidth: "960px", margin: "0 auto" }}
        >
          <p
            className="animate-fade-up animate-fade-up-1"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "11px",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "rgba(250,250,250,0.3)",
              marginBottom: "32px",
              fontVariant: "small-caps",
            }}
          >
            Where we&apos;ve been
          </p>

          <div
            className="animate-fade-up animate-fade-up-2"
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
              Stanford · Berkeley · Harvard · Kellogg · HEC Paris · University of
              AI Abu Dhabi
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
              Milken Institute · Forbes · CES · SXSW · TOKEN2049 · Public
              Investment Fund
            </p>
          </div>
        </div>
      </section>

      {/* ── SELECTIVITY — emotional peak ───────────────────────────────── */}
      {/* Thin rule above */}
      <div style={{ padding: "0 0", borderTop: "1px solid rgba(255,255,255,0.05)" }} />

      <section style={{ padding: "208px 24px" }}>
        <div
          ref={selectivityRef}
          className="in-view"
          style={{ maxWidth: "680px", margin: "0 auto", textAlign: "center" }}
        >
          {[
            "We take on a limited number of situations each year.",
            "We do not run open cohorts.",
            "Engagement is by referral or direct invitation.",
          ].map((line, i) => (
            <p
              key={i}
              className={`animate-fade-up animate-fade-up-s${i + 1}`}
              style={{
                fontFamily: "var(--font-serif)",
                fontStyle: "italic",
                fontSize: "clamp(22px, 2.8vw, 29px)",
                color: "rgba(250,250,250,0.65)",
                lineHeight: 1.65,
                marginBottom: i < 2 ? "20px" : "0",
              }}
            >
              {line}
            </p>
          ))}
        </div>
      </section>

      {/* ── CONTACT / CTA ──────────────────────────────────────────────── */}
      <section style={{ background: "#0A0A0A", padding: "160px 24px" }}>
        <div
          ref={ctaRef}
          className="in-view"
          style={{ maxWidth: "680px", margin: "0 auto", textAlign: "center" }}
        >
          <p
            className="animate-fade-up animate-fade-up-1"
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

          <p
            className="animate-fade-up animate-fade-up-2"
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

          <a
            href="mailto:contact@cruxadvisory.com"
            className="animate-fade-up animate-fade-up-3"
            style={{
              display: "inline-block",
              fontFamily: "var(--font-sans)",
              fontSize: "12px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(250,250,250,0.7)",
              textDecoration: "none",
              border: "1px solid rgba(255,255,255,0.1)",
              padding: "12px 32px",
              transition: "border-color 0.2s ease, color 0.2s ease",
              marginBottom: "32px",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)";
              e.currentTarget.style.color = "#FAFAFA";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
              e.currentTarget.style.color = "rgba(250,250,250,0.7)";
            }}
          >
            Request conversation
          </a>

          <p
            className="animate-fade-up animate-fade-up-4"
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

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

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const problemRef = useInViewAnimation();
  const whereHelpRef = useInViewAnimation();
  const howRef = useInViewAnimation();
  const selectedRef = useInViewAnimation();
  const whoRef = useInViewAnimation();
  const accessRef = useInViewAnimation();
  const ctaRef = useInViewAnimation();

  const [scrolled, setScrolled] = useState(false);
  const [hoveredArena, setHoveredArena] = useState<number | null>(null);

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

  const arenas = [
    {
      num: "01",
      label: "Strategic Positioning",
      desc: "When the market is changing, the old story stops working. We help leaders find and hold a position that earns credibility, not just attention.",
      context: "Brand repositioning · market inflection · cultural transition",
    },
    {
      num: "02",
      label: "Market Entry and Expansion",
      desc: "When growth depends on credibility across new geographies, sectors, or audiences. We shape the conditions before you move.",
      context: "New markets · sector pivots · strategic partnerships",
    },
    {
      num: "03",
      label: "AI, Systems, and Institutional Readiness",
      desc: "When leaders need to decide what to build, what to adopt, and what not to do. We separate signal from noise and help you make the right call.",
      context: "AI strategy · platform decisions · regulatory navigation",
    },
  ];

  const howItems = [
    {
      label: "Frame the real problem",
      desc: "We map the actual challenge, not the visible one. Most important problems are misdiagnosed before they are mishandled.",
    },
    {
      label: "System mapping",
      desc: "We identify the forces across markets, culture, and power that shape your decision space.",
    },
    {
      label: "Decision design",
      desc: "We clarify options, tradeoffs, and second-order effects — so you move with conviction, not hope.",
    },
    {
      label: "Activate the right operators",
      desc: "We bring in the right people for execution — powered with AI, not generic advisors.",
    },
  ];

  const situations = [
    "Repositioned a legacy business at a market inflection point.",
    "Shaped U.S. entry strategy for a global consumer brand.",
    "Advised leadership teams on AI strategy, brand risk, and institutional readiness.",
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
            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(250,250,250,0.6)")}
          >
            Request a private conversation <span className="cta-arrow">→</span>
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
            Advisory for consequential decisions in the age of AI.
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
              color: "rgba(250,250,250,0.40)",
              maxWidth: "520px",
              lineHeight: 1.75,
              marginBottom: "48px",
            }}
          >
            Crux helps a small number of brands, founders, family-led
            businesses, and institutions navigate inflection points across
            positioning, market entry, technology, and cultural change.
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
            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(250,250,250,0.6)")}
          >
            Request a private conversation <span className="cta-arrow">→</span>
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

      <hr style={{ border: "none", borderTop: "1px solid rgba(255,255,255,0.06)", margin: 0 }} />

      {/* ── THE PROBLEM ────────────────────────────────────────────────── */}
      <section style={{ padding: "160px 24px" }}>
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

          <div className="animate-fade-up animate-fade-up-3" style={{ marginBottom: "40px" }}>
            {[
              "A product decision becomes geopolitical.",
              "A capital decision becomes cultural.",
              "A brand decision becomes existential.",
            ].map((line) => (
              <p
                key={line}
                style={{
                  fontFamily: "'Courier New', Courier, monospace",
                  fontSize: "17px",
                  color: "rgba(250,250,250,0.6)",
                  lineHeight: 2,
                  letterSpacing: "0.01em",
                }}
              >
                {line}
              </p>
            ))}
          </div>

          <div
            className="animate-fade-up animate-fade-up-4"
            style={{
              borderLeft: `2px solid ${ACCENT}`,
              paddingLeft: "24px",
              marginBottom: "48px",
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

          <div className="animate-fade-up animate-fade-up-5" style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {[
              { text: "We connect brand, technology, market, and power — because these decisions no longer live in separate boxes.", opacity: 0.80 },
              { text: "We clarify what is true when the market is noisy.", opacity: 0.50 },
              { text: "We help leaders make the right call before momentum hardens around the wrong one.", opacity: 0.35 },
            ].map((item, i) => (
              <p
                key={i}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "18px",
                  color: `rgba(250,250,250,${item.opacity})`,
                  lineHeight: 1.75,
                }}
              >
                {item.text}
              </p>
            ))}
          </div>
        </div>
      </section>

      <hr style={{ border: "none", borderTop: "1px solid rgba(255,255,255,0.06)", margin: 0 }} />

      {/* ── WHERE WE HELP ───────────────────────────────────────────────── */}
      <section style={{ padding: "160px 24px" }}>
        <div
          ref={whereHelpRef}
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
              marginBottom: "64px",
            }}
          >
            Where we help
          </p>

          {arenas.map((arena, i) => (
            <div
              key={arena.label}
              className={`animate-fade-up animate-fade-up-${i + 2} arena-row`}
              onMouseEnter={() => setHoveredArena(i)}
              onMouseLeave={() => setHoveredArena(null)}
              style={{
                borderTop: hoveredArena === i
                  ? `2px solid rgba(184,150,12,0.5)`
                  : "1px solid rgba(255,255,255,0.06)",
                paddingLeft: hoveredArena === i ? "20px" : "0",
                transition: "border-color 0.3s ease, padding-left 0.3s ease",
              }}
            >
              <div>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "11px",
                    letterSpacing: "0.2em",
                    color: ACCENT,
                    opacity: 0.8,
                    marginBottom: "12px",
                  }}
                >
                  {arena.num}
                </p>
                <h3
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 700,
                    fontSize: "clamp(16px, 1.6vw, 20px)",
                    color: hoveredArena === i ? "#FAFAFA" : "rgba(250,250,250,0.85)",
                    lineHeight: 1.35,
                    transition: "color 0.3s ease",
                  }}
                >
                  {arena.label}
                </h3>
              </div>
              <div>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "17px",
                    color: "rgba(250,250,250,0.65)",
                    lineHeight: 1.75,
                    marginBottom: "16px",
                  }}
                >
                  {arena.desc}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "12px",
                    color: "rgba(250,250,250,0.25)",
                    letterSpacing: "0.08em",
                  }}
                >
                  {arena.context}
                </p>
              </div>
            </div>
          ))}

          <div
            className="animate-fade-up animate-fade-up-6"
            style={{
              borderTop: "1px solid rgba(255,255,255,0.06)",
              paddingTop: "32px",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-serif)",
                fontStyle: "italic",
                fontSize: "15px",
                color: "rgba(250,250,250,0.28)",
                lineHeight: 1.65,
              }}
            >
              Culture and next generation readiness runs as a cross-cutting
              lens across every engagement.
            </p>
          </div>
        </div>
      </section>

      <hr style={{ border: "none", borderTop: "1px solid rgba(255,255,255,0.06)", margin: 0 }} />

      {/* ── HOW WE WORK ────────────────────────────────────────────────── */}
      <section style={{ padding: "160px 24px" }}>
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
            }}
          >
            How we work
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
            {howItems.map((item, i) => (
              <div
                key={item.label}
                className={`animate-fade-up animate-fade-up-${i + 2}`}
                style={{ position: "relative" }}
              >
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

      {/* ── SELECTED SITUATIONS ─────────────────────────────────────────── */}
      <section style={{ padding: "160px 24px" }}>
        <div
          ref={selectedRef}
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
            }}
          >
            Selected situations
          </p>

          <div>
            {situations.map((s, i) => (
              <div
                key={i}
                className={`animate-fade-up animate-fade-up-${i + 2}`}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "24px",
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                  padding: "32px 0",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "11px",
                    letterSpacing: "0.1em",
                    color: ACCENT,
                    opacity: 0.65,
                    flexShrink: 0,
                    marginTop: "5px",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "20px",
                    color: "rgba(250,250,250,0.75)",
                    lineHeight: 1.65,
                  }}
                >
                  {s}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr style={{ border: "none", borderTop: "1px solid rgba(255,255,255,0.06)", margin: 0 }} />

      {/* ── WHO WE ARE ─────────────────────────────────────────────────── */}
      <section style={{ padding: "160px 24px" }}>
        <div
          ref={whoRef}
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
              marginBottom: "32px",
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
              marginBottom: "40px",
            }}
          >
            A small group of operators who have built at scale across technology,
            culture, and capital.
          </p>

          <p
            className="animate-fade-up animate-fade-up-3"
            style={{
              fontFamily: "var(--font-serif)",
              fontStyle: "italic",
              fontSize: "16px",
              color: "rgba(250,250,250,0.28)",
              lineHeight: 1.7,
            }}
          >
            Experience spanning global brands, frontier technology, higher
            education, and capital networks.
          </p>
        </div>
      </section>

      {/* ── ACCESS ──────────────────────────────────────────────────────── */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }} />

      <section style={{ padding: "208px 24px" }}>
        <div
          ref={accessRef}
          className="in-view"
          style={{ maxWidth: "680px", margin: "0 auto", textAlign: "center" }}
        >
          {[
            "A small number of engagements each year.",
            "Work begins through introduction or private inquiry.",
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
                marginBottom: i < 1 ? "20px" : "0",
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
            Request a private conversation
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

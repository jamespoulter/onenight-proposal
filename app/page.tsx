"use client";

import { useEffect, useRef, useState } from "react";

function useInViewAnimation(threshold = 0.12) {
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

const phases = [
  {
    num: "01",
    label: "Audience Intelligence & Community Mapping",
    desc: "Deep-dive into existing reader communities across Goodreads, Amazon, and Spotify. Map the audience landscape, identify super-fans, and build a proprietary intelligence layer that drives every decision downstream.",
    context: "Goodreads · Amazon · Spotify · community analysis",
    months: "Months 1–2",
  },
  {
    num: "02",
    label: "AI Content Engine — Book-to-Film Pipeline",
    desc: "Build a sustained editorial, social, and email content operation using AI to scale authentic storytelling. Convert book moments into film anticipation through a programmatic content calendar.",
    context: "Editorial · social · email · AI generation",
    months: "Months 2–5",
  },
  {
    num: "03",
    label: "Community Activation Strategy",
    desc: "Design the reader-to-viewer journey end-to-end. Activate fan communities, build micro-influencer networks, and create the social proof architecture that turns readers into advocates — and advocates into early adopters.",
    context: "Community design · influencer · advocacy",
    months: "Months 3–8",
  },
  {
    num: "04",
    label: "Pre-Launch Buzz Campaign",
    desc: "Execute a precision demand-generation campaign in the 90 days before theatrical release. Orchestrate the moment of maximum cultural intensity — driving awareness, urgency, and opening weekend intent.",
    context: "Demand gen · press · theatrical activation",
    months: "Months 9–12",
  },
  {
    num: "05",
    label: "AI Tooling & Automation Stack",
    desc: "Build the Wonder Road team a permanent capability — not just a campaign. Implement an AI tooling and automation stack that gives them ongoing leverage over audience data, content, and community management.",
    context: "AI tools · automation · team capability",
    months: "Throughout",
  },
];

const team = [
  {
    name: "James Poulter",
    role: "Lead Strategist",
    org: "ThreePoint",
    bio: "James has spent two decades at the intersection of brand, technology, and culture — working with global organisations including Vodafone, Shell, Google, and the BBC. He was Head of Voice & AI at Lego during their pioneering AI era, and now runs ThreePoint, a strategic practice specialising in AI-powered growth.",
  },
  {
    name: "Jess Chin",
    role: "Strategy & Delivery Lead",
    org: "The Liminal Group",
    bio: "Jess brings deep expertise in cultural strategy, brand positioning, and the architecture of high-trust creative partnerships. Through The Liminal Group, she works at the edges of culture and commerce — helping ambitious projects find the audiences they deserve.",
  },
  {
    name: "Mimi Chan",
    role: "Audience & Book Marketing",
    org: "The Liminal Group",
    bio: "Mimi is one of the most respected voices in book-to-film audience strategy. Formerly of Amazon Books and Goodreads, she brings direct insight into the reader communities where this film's audience already lives — and what it takes to move them from page to screen.",
  },
];

const timeline = [
  { phase: "Phase 1: Intelligence", period: "Months 1–2", items: ["Audience mapping", "Community audit", "Data infrastructure"] },
  { phase: "Phase 2: Content Engine", period: "Months 2–5", items: ["AI pipeline build", "Editorial calendar", "Social framework"] },
  { phase: "Phase 3: Activation", period: "Months 3–8", items: ["Community launch", "Influencer network", "Advocacy programme"] },
  { phase: "Phase 4: Buzz Campaign", period: "Months 9–12", items: ["Pre-launch campaign", "Press activation", "Opening weekend push"] },
  { phase: "Phase 5: AI Stack", period: "Throughout", items: ["Tool deployment", "Team training", "Ongoing automation"] },
];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const opportunityRef = useInViewAnimation();
  const approachRef = useInViewAnimation();
  const teamRef = useInViewAnimation();
  const investmentRef = useInViewAnimation();
  const timelineRef = useInViewAnimation();
  const nextStepsRef = useInViewAnimation();

  const [scrolled, setScrolled] = useState(false);
  const [hoveredPhase, setHoveredPhase] = useState<number | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState(false);

  const PROPOSAL_PASSWORD = "onenight2026";

  useEffect(() => {
    const stored = sessionStorage.getItem("onenight-auth");
    if (stored === "true") setIsAuthenticated(true);
  }, []);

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

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === PROPOSAL_PASSWORD) {
      sessionStorage.setItem("onenight-auth", "true");
      setIsAuthenticated(true);
      setPasswordError(false);
    } else {
      setPasswordError(true);
      setPasswordInput("");
    }
  };

  // ── PASSWORD GATE ─────────────────────────────────────────────────────────
  if (!isAuthenticated) {
    return (
      <div
        style={{
          background: "#000000",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
          position: "relative",
        }}
      >
        {/* grain overlay */}
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            backgroundSize: "200px 200px",
            opacity: 0.028,
            pointerEvents: "none",
            zIndex: 1,
          }}
        />

        <div style={{ position: "relative", zIndex: 2, textAlign: "center", maxWidth: "400px", width: "100%" }}>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "11px",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "rgba(250,250,250,0.25)",
              marginBottom: "48px",
            }}
          >
            Confidential Proposal
          </p>

          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontStyle: "italic",
              fontSize: "clamp(22px, 4vw, 28px)",
              color: "rgba(250,250,250,0.8)",
              marginBottom: "12px",
              fontWeight: 400,
              lineHeight: 1.3,
            }}
          >
            One Night in a Thousand Years
          </h1>

          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "13px",
              color: "rgba(250,250,250,0.3)",
              marginBottom: "56px",
              letterSpacing: "0.05em",
            }}
          >
            AI-Powered Book-to-Film Audience Strategy
          </p>

          <div
            style={{
              width: "40px",
              height: "1px",
              background: `rgba(184,150,12,0.4)`,
              margin: "0 auto 48px",
            }}
          />

          <form onSubmit={handlePasswordSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <input
              type="password"
              value={passwordInput}
              onChange={(e) => { setPasswordInput(e.target.value); setPasswordError(false); }}
              placeholder="Enter access code"
              autoFocus
              style={{
                background: "rgba(255,255,255,0.04)",
                border: passwordError ? `1px solid rgba(220,80,80,0.5)` : "1px solid rgba(255,255,255,0.1)",
                color: "#FAFAFA",
                fontFamily: "var(--font-sans)",
                fontSize: "14px",
                padding: "14px 20px",
                textAlign: "center",
                letterSpacing: "0.1em",
                outline: "none",
                transition: "border-color 0.2s ease",
                width: "100%",
              }}
              onFocus={(e) => { if (!passwordError) e.currentTarget.style.borderColor = "rgba(184,150,12,0.5)"; }}
              onBlur={(e) => { if (!passwordError) e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}
            />
            {passwordError && (
              <p style={{ fontFamily: "var(--font-sans)", fontSize: "12px", color: "rgba(220,80,80,0.8)", letterSpacing: "0.05em" }}>
                Incorrect access code. Please try again.
              </p>
            )}
            <button
              type="submit"
              style={{
                background: "transparent",
                border: "1px solid rgba(255,255,255,0.15)",
                color: "rgba(250,250,250,0.7)",
                fontFamily: "var(--font-sans)",
                fontSize: "12px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                padding: "13px 32px",
                cursor: "pointer",
                transition: "border-color 0.2s ease, color 0.2s ease",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(184,150,12,0.5)"; e.currentTarget.style.color = "#FAFAFA"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; e.currentTarget.style.color = "rgba(250,250,250,0.7)"; }}
            >
              View Proposal →
            </button>
          </form>

          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "11px",
              color: "rgba(250,250,250,0.12)",
              marginTop: "48px",
              letterSpacing: "0.05em",
            }}
          >
            For access, contact jp@threepoint.io
          </p>
        </div>
      </div>
    );
  }

  // ── MAIN PROPOSAL ─────────────────────────────────────────────────────────
  return (
    <div style={{ background: "#000000", minHeight: "100vh" }}>

      {/* ── NAV ─────────────────────────────────────────────────────────────── */}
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
              fontFamily: "var(--font-serif)",
              fontStyle: "italic",
              fontWeight: 400,
              fontSize: "15px",
              color: "rgba(250,250,250,0.5)",
              letterSpacing: "0.02em",
            }}
          >
            One Night in a Thousand Years
          </span>
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "11px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(250,250,250,0.2)",
            }}
          >
            Confidential
          </span>
        </div>
      </nav>

      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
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
              color: "rgba(250,250,250,0.25)",
              marginBottom: "48px",
            }}
          >
            A Proposal for Wonder Road Films
          </p>

          <h1
            className="animate-fade-up animate-fade-up-2"
            style={{
              fontFamily: "var(--font-serif)",
              fontWeight: 400,
              fontStyle: "italic",
              fontSize: "clamp(36px, 7vw, 80px)",
              color: "#FAFAFA",
              marginBottom: "8px",
              lineHeight: 1.1,
              maxWidth: "800px",
            }}
          >
            One Night in a Thousand Years
          </h1>

          <p
            className="animate-fade-up animate-fade-up-3"
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 700,
              fontSize: "clamp(11px, 1.2vw, 13px)",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: ACCENT,
              marginBottom: "40px",
              opacity: 0.9,
            }}
          >
            AI-Powered Book-to-Film Audience Strategy
          </p>

          <div
            className="animate-fade-up animate-fade-up-4"
            style={{
              width: "40px",
              height: "1px",
              background: `rgba(184,150,12,0.4)`,
              margin: "0 auto 40px",
            }}
          />

          <p
            className="animate-fade-up animate-fade-up-5"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(16px, 2vw, 21px)",
              color: "rgba(250,250,250,0.55)",
              maxWidth: "580px",
              lineHeight: 1.75,
              marginBottom: "56px",
            }}
          >
            Turn the novel's existing readership into the film's opening weekend audience —
            through a 12-month AI-powered strategy built for Wonder Road Films.
          </p>

          <a
            href="#opportunity"
            className="animate-fade-up animate-fade-up-6 cta-link"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "12px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(250,250,250,0.5)",
              textDecoration: "none",
              display: "inline-block",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#FAFAFA")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(250,250,250,0.5)")}
          >
            Read the proposal <span className="cta-arrow">↓</span>
          </a>
        </div>

        <p
          style={{
            position: "absolute",
            bottom: "40px",
            fontFamily: "var(--font-sans)",
            fontSize: "11px",
            letterSpacing: "0.15em",
            color: "rgba(250,250,250,0.12)",
          }}
        >
          Prepared by The Liminal Group in partnership with ThreePoint
        </p>
      </section>

      <hr style={{ border: "none", borderTop: "1px solid rgba(255,255,255,0.06)", margin: 0 }} />

      {/* ── THE OPPORTUNITY ──────────────────────────────────────────────────── */}
      <section id="opportunity" style={{ padding: "160px 24px" }}>
        <div
          ref={opportunityRef}
          className="in-view"
          style={{ maxWidth: "680px", margin: "0 auto" }}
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
            The Opportunity
          </p>

          <p
            className="animate-fade-up animate-fade-up-2"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "22px",
              color: "rgba(250,250,250,0.8)",
              lineHeight: 1.75,
              marginBottom: "32px",
            }}
          >
            Most films wait until marketing budgets unlock.
            <br />
            This one doesn&apos;t have to.
          </p>

          <p
            className="animate-fade-up animate-fade-up-3"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "18px",
              color: "rgba(250,250,250,0.5)",
              lineHeight: 1.8,
              marginBottom: "48px",
            }}
          >
            <em>One Night in a Thousand Years</em> already has something most films never achieve:
            a proven audience. Amazon #1 bestseller. Audie Award finalist. A Spotify pick.
            The book has done the audience-building work. The opportunity is to channel it.
          </p>

          <div
            className="animate-fade-up animate-fade-up-4"
            style={{
              borderLeft: `2px solid ${ACCENT}`,
              paddingLeft: "28px",
              marginBottom: "56px",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "21px",
                color: "#FAFAFA",
                lineHeight: 1.7,
                fontWeight: 500,
              }}
            >
              The book is not just a source material.
              It&apos;s a 12-month audience acquisition engine — if you use it right.
            </p>
          </div>

          <div className="animate-fade-up animate-fade-up-5" style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {[
              { text: "Readers are already emotionally invested in these characters, this world, this story. The conversion path from page to screen has never been shorter.", opacity: 0.75 },
              { text: "The target audience spans two cohorts with different but compatible motivations — adults 35–50 who want nostalgia, teens and young adults who want aspiration. Both are reachable, both are convertible.", opacity: 0.5 },
              { text: "With theatrical release set for Q3–Q4 2027, the timeline is long enough to build real demand — and short enough that every month of inaction is a month of audience left on the table.", opacity: 0.32 },
            ].map((item, i) => (
              <p
                key={i}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "17px",
                  color: `rgba(250,250,250,${item.opacity})`,
                  lineHeight: 1.8,
                }}
              >
                {item.text}
              </p>
            ))}
          </div>
        </div>
      </section>

      <hr style={{ border: "none", borderTop: "1px solid rgba(255,255,255,0.06)", margin: 0 }} />

      {/* ── OUR APPROACH ────────────────────────────────────────────────────── */}
      <section id="approach" style={{ padding: "160px 24px" }}>
        <div
          ref={approachRef}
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
              marginBottom: "24px",
            }}
          >
            Our Approach
          </p>

          <p
            className="animate-fade-up animate-fade-up-2"
            style={{
              fontFamily: "var(--font-serif)",
              fontStyle: "italic",
              fontSize: "clamp(18px, 2.2vw, 24px)",
              color: "rgba(250,250,250,0.45)",
              marginBottom: "80px",
              lineHeight: 1.55,
              maxWidth: "580px",
            }}
          >
            Five strategic phases. Twelve months. One outcome — readers in seats on opening weekend.
          </p>

          {phases.map((phase, i) => (
            <div
              key={phase.label}
              className={`animate-fade-up animate-fade-up-${i + 3} arena-row`}
              onMouseEnter={() => setHoveredPhase(i)}
              onMouseLeave={() => setHoveredPhase(null)}
              style={{
                borderTop: hoveredPhase === i
                  ? `2px solid rgba(184,150,12,0.45)`
                  : "1px solid rgba(255,255,255,0.06)",
                paddingLeft: hoveredPhase === i ? "20px" : "0",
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
                    marginBottom: "8px",
                  }}
                >
                  {phase.num}
                </p>
                <h3
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 700,
                    fontSize: "clamp(14px, 1.5vw, 18px)",
                    color: hoveredPhase === i ? "#FAFAFA" : "rgba(250,250,250,0.85)",
                    lineHeight: 1.35,
                    transition: "color 0.3s ease",
                    marginBottom: "6px",
                  }}
                >
                  {phase.label}
                </h3>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "11px",
                    color: "rgba(250,250,250,0.25)",
                    letterSpacing: "0.08em",
                  }}
                >
                  {phase.months}
                </p>
              </div>
              <div>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "16px",
                    color: "rgba(250,250,250,0.6)",
                    lineHeight: 1.8,
                    marginBottom: "12px",
                  }}
                >
                  {phase.desc}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "12px",
                    color: "rgba(250,250,250,0.22)",
                    letterSpacing: "0.08em",
                  }}
                >
                  {phase.context}
                </p>
              </div>
            </div>
          ))}

          <div
            className="animate-fade-up animate-fade-up-9"
            style={{
              borderTop: "1px solid rgba(255,255,255,0.06)",
              paddingTop: "40px",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-serif)",
                fontStyle: "italic",
                fontSize: "15px",
                color: "rgba(250,250,250,0.25)",
                lineHeight: 1.65,
              }}
            >
              AI runs as the connective tissue across every phase — not as a gimmick, but as operational leverage that scales what your team can do without scaling headcount.
            </p>
          </div>
        </div>
      </section>

      <hr style={{ border: "none", borderTop: "1px solid rgba(255,255,255,0.06)", margin: 0 }} />

      {/* ── THE TEAM ─────────────────────────────────────────────────────────── */}
      <section id="team" style={{ padding: "160px 24px" }}>
        <div
          ref={teamRef}
          className="in-view"
          style={{ maxWidth: "860px", margin: "0 auto" }}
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
            The Team
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {team.map((member, i) => (
              <div
                key={member.name}
                className={`animate-fade-up animate-fade-up-${i + 2}`}
                style={{
                  borderTop: "1px solid rgba(255,255,255,0.06)",
                  padding: "48px 0",
                  display: "grid",
                  gridTemplateColumns: "200px 1fr",
                  gap: "48px",
                }}
              >
                <div>
                  <p
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontWeight: 700,
                      fontSize: "16px",
                      color: "#FAFAFA",
                      marginBottom: "6px",
                      lineHeight: 1.3,
                    }}
                  >
                    {member.name}
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "12px",
                      color: ACCENT,
                      opacity: 0.85,
                      letterSpacing: "0.05em",
                      marginBottom: "4px",
                    }}
                  >
                    {member.role}
                  </p>
                  <p
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "12px",
                      color: "rgba(250,250,250,0.25)",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {member.org}
                  </p>
                </div>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "16px",
                    color: "rgba(250,250,250,0.55)",
                    lineHeight: 1.8,
                    alignSelf: "center",
                  }}
                >
                  {member.bio}
                </p>
              </div>
            ))}
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }} />
          </div>
        </div>
      </section>

      <hr style={{ border: "none", borderTop: "1px solid rgba(255,255,255,0.06)", margin: 0 }} />

      {/* ── INVESTMENT ──────────────────────────────────────────────────────── */}
      <section id="investment" style={{ padding: "160px 24px" }}>
        <div
          ref={investmentRef}
          className="in-view"
          style={{ maxWidth: "680px", margin: "0 auto" }}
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
            Investment
          </p>

          <div className="animate-fade-up animate-fade-up-2" style={{ marginBottom: "64px" }}>
            <p
              style={{
                fontFamily: "var(--font-serif)",
                fontStyle: "normal",
                fontWeight: 400,
                fontSize: "clamp(52px, 10vw, 88px)",
                color: "#FAFAFA",
                lineHeight: 1,
                marginBottom: "8px",
                letterSpacing: "-0.02em",
              }}
            >
              $50,000
            </p>
            <p
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "14px",
                color: "rgba(250,250,250,0.3)",
                letterSpacing: "0.1em",
              }}
            >
              USD · 12-month engagement
            </p>
          </div>

          <div className="animate-fade-up animate-fade-up-3" style={{ display: "flex", flexDirection: "column", gap: "32px", marginBottom: "64px" }}>
            {[
              { label: "Engagement duration", value: "12 months" },
              { label: "Delivery model", value: "Retainer-based, milestone anchored" },
              { label: "Team structure", value: "3-person lead team + AI tooling" },
              { label: "Reporting", value: "Monthly strategy reviews + quarterly board-ready decks" },
              { label: "Deliverables", value: "Audience intelligence reports, content strategy, tooling deployment, campaign execution" },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                  paddingBottom: "20px",
                  gap: "24px",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "13px",
                    color: "rgba(250,250,250,0.3)",
                    letterSpacing: "0.04em",
                    flexShrink: 0,
                  }}
                >
                  {item.label}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "14px",
                    color: "rgba(250,250,250,0.7)",
                    textAlign: "right",
                    lineHeight: 1.5,
                  }}
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div
            className="animate-fade-up animate-fade-up-4"
            style={{
              borderLeft: `2px solid rgba(184,150,12,0.3)`,
              paddingLeft: "24px",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-serif)",
                fontStyle: "italic",
                fontSize: "17px",
                color: "rgba(250,250,250,0.35)",
                lineHeight: 1.7,
              }}
            >
              This investment builds an audience that doesn&apos;t disappear after opening weekend.
              The community, tools, and data infrastructure we create remain with Wonder Road Films.
            </p>
          </div>
        </div>
      </section>

      <hr style={{ border: "none", borderTop: "1px solid rgba(255,255,255,0.06)", margin: 0 }} />

      {/* ── TIMELINE ─────────────────────────────────────────────────────────── */}
      <section id="timeline" style={{ padding: "160px 24px" }}>
        <div
          ref={timelineRef}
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
              marginBottom: "80px",
            }}
          >
            12-Month Timeline
          </p>

          {/* Timeline visual */}
          <div className="animate-fade-up animate-fade-up-2" style={{ marginBottom: "64px" }}>
            {/* Track */}
            <div
              style={{
                position: "relative",
                marginBottom: "40px",
              }}
            >
              {/* Month labels */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(12, 1fr)",
                  marginBottom: "12px",
                  gap: "4px",
                }}
              >
                {Array.from({ length: 12 }, (_, i) => (
                  <p
                    key={i}
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "10px",
                      color: "rgba(250,250,250,0.2)",
                      textAlign: "center",
                      letterSpacing: "0.05em",
                    }}
                  >
                    M{i + 1}
                  </p>
                ))}
              </div>

              {/* Phase bars */}
              {[
                { label: "Intelligence", start: 0, span: 2, color: "rgba(184,150,12,0.7)" },
                { label: "Content Engine", start: 1, span: 4, color: "rgba(184,150,12,0.55)" },
                { label: "Activation", start: 2, span: 6, color: "rgba(184,150,12,0.4)" },
                { label: "Buzz Campaign", start: 8, span: 4, color: "rgba(184,150,12,0.65)" },
                { label: "AI Stack", start: 0, span: 12, color: "rgba(184,150,12,0.12)" },
              ].map((bar, i) => (
                <div
                  key={bar.label}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(12, 1fr)",
                    gap: "4px",
                    marginBottom: "8px",
                    alignItems: "center",
                  }}
                >
                  {Array.from({ length: 12 }, (_, col) => (
                    <div
                      key={col}
                      style={{
                        height: "28px",
                        background:
                          col >= bar.start && col < bar.start + bar.span
                            ? bar.color
                            : "transparent",
                        borderRadius:
                          col === bar.start
                            ? "2px 0 0 2px"
                            : col === bar.start + bar.span - 1
                            ? "0 2px 2px 0"
                            : "0",
                        position: "relative",
                        display: "flex",
                        alignItems: "center",
                        paddingLeft: col === bar.start ? "8px" : undefined,
                        overflow: "visible",
                      }}
                    >
                      {col === bar.start && (
                        <span
                          style={{
                            fontFamily: "var(--font-sans)",
                            fontSize: "10px",
                            color: i === 4 ? "rgba(250,250,250,0.3)" : "rgba(250,250,250,0.7)",
                            whiteSpace: "nowrap",
                            letterSpacing: "0.04em",
                            position: "absolute",
                            left: "8px",
                            zIndex: 2,
                          }}
                        >
                          {bar.label}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Phase detail cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "1px",
              background: "rgba(255,255,255,0.06)",
            }}
          >
            {timeline.map((phase, i) => (
              <div
                key={phase.phase}
                className={`animate-fade-up animate-fade-up-${i + 3}`}
                style={{
                  background: "#000",
                  padding: "32px 28px",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "11px",
                    color: ACCENT,
                    opacity: 0.75,
                    letterSpacing: "0.1em",
                    marginBottom: "12px",
                  }}
                >
                  {phase.period}
                </p>
                <p
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontWeight: 600,
                    fontSize: "13px",
                    color: "rgba(250,250,250,0.85)",
                    marginBottom: "20px",
                    letterSpacing: "0.01em",
                  }}
                >
                  {phase.phase}
                </p>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "8px" }}>
                  {phase.items.map((item) => (
                    <li
                      key={item}
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: "13px",
                        color: "rgba(250,250,250,0.35)",
                        lineHeight: 1.5,
                        paddingLeft: "14px",
                        position: "relative",
                      }}
                    >
                      <span
                        style={{
                          position: "absolute",
                          left: 0,
                          color: ACCENT,
                          opacity: 0.5,
                        }}
                      >
                        ·
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr style={{ border: "none", borderTop: "1px solid rgba(255,255,255,0.06)", margin: 0 }} />

      {/* ── NEXT STEPS ──────────────────────────────────────────────────────── */}
      <section id="next-steps" style={{ background: "#0A0A0A", padding: "160px 24px" }}>
        <div
          ref={nextStepsRef}
          className="in-view"
          style={{ maxWidth: "680px", margin: "0 auto", textAlign: "center" }}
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
            Next Steps
          </p>

          <p
            className="animate-fade-up animate-fade-up-2"
            style={{
              fontFamily: "var(--font-serif)",
              fontStyle: "italic",
              fontSize: "clamp(22px, 3vw, 30px)",
              color: "rgba(250,250,250,0.75)",
              lineHeight: 1.55,
              marginBottom: "24px",
            }}
          >
            We&apos;re ready to begin as soon as you are.
          </p>

          <p
            className="animate-fade-up animate-fade-up-3"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "17px",
              color: "rgba(250,250,250,0.4)",
              lineHeight: 1.8,
              marginBottom: "64px",
              maxWidth: "480px",
              margin: "0 auto 64px",
            }}
          >
            If this proposal resonates, the next step is a short discovery call to confirm scope,
            timing, and any adjustments before we move to contract.
          </p>

          <div className="animate-fade-up animate-fade-up-4" style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap", marginBottom: "48px" }}>
            <a
              href="mailto:jp@threepoint.io"
              style={{
                display: "inline-block",
                fontFamily: "var(--font-sans)",
                fontSize: "12px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "rgba(250,250,250,0.7)",
                textDecoration: "none",
                border: "1px solid rgba(255,255,255,0.12)",
                padding: "13px 28px",
                transition: "border-color 0.2s ease, color 0.2s ease",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = `rgba(184,150,12,0.5)`; e.currentTarget.style.color = "#FAFAFA"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; e.currentTarget.style.color = "rgba(250,250,250,0.7)"; }}
            >
              jp@threepoint.io
            </a>
            <a
              href="mailto:jess@theliminalgroup.co"
              style={{
                display: "inline-block",
                fontFamily: "var(--font-sans)",
                fontSize: "12px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "rgba(250,250,250,0.7)",
                textDecoration: "none",
                border: "1px solid rgba(255,255,255,0.12)",
                padding: "13px 28px",
                transition: "border-color 0.2s ease, color 0.2s ease",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = `rgba(184,150,12,0.5)`; e.currentTarget.style.color = "#FAFAFA"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; e.currentTarget.style.color = "rgba(250,250,250,0.7)"; }}
            >
              jess@theliminalgroup.co
            </a>
          </div>

          <p
            className="animate-fade-up animate-fade-up-5"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "13px",
              color: "rgba(250,250,250,0.18)",
              letterSpacing: "0.08em",
            }}
          >
            This proposal is confidential and prepared exclusively for Wonder Road Films.
          </p>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────────────────── */}
      <footer
        style={{
          borderTop: "1px solid rgba(255,255,255,0.05)",
          padding: "32px 24px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "12px",
            color: "rgba(250,250,250,0.18)",
            letterSpacing: "0.08em",
            textAlign: "center",
          }}
        >
          A proposal from The Liminal Group in partnership with ThreePoint
        </p>
      </footer>
    </div>
  );
}

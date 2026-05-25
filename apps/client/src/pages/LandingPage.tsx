import { Link } from "react-router-dom"
import { motion,  AnimatePresence } from "framer-motion"
import { useEffect, useState, useRef } from "react"

import { LogoWordmark } from "../components/LogoWordmark"

/* ═══════════════════════════════════════════════════
   TYPES
═══════════════════════════════════════════════════ */




/* ═══════════════════════════════════════════════════
   FADE-IN ON SCROLL
═══════════════════════════════════════════════════ */
function FadeIn({
  children,
  delay = 0,
  y = 20,
}: {
  children: React.ReactNode
  delay?: number
  y?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/* ═══════════════════════════════════════════════════
   LIVE ACTIVITY FEED (hero card)
═══════════════════════════════════════════════════ */
const FEED_EVENTS = [
  { icon: "◈", text: "Task synced",             sub: "Backend team · just now"  },
  { icon: "◎", text: "Offline edit saved",       sub: "Aryan · 2s ago"           },
  { icon: "⊙", text: "3 members joined",         sub: "Nexus Team · 5s ago"      },
  { icon: "◈", text: "Conflict resolved",        sub: "Auto-merge · 8s ago"      },
  { icon: "◎", text: "Changes pushed live",      sub: "Sync engine · 12s ago"    },
]

function LiveFeed() {
  const [items, setItems] = useState(FEED_EVENTS.slice(0, 3))
  const idx = useRef(3)

  useEffect(() => {
    const t = setInterval(() => {
      const next = FEED_EVENTS[idx.current % FEED_EVENTS.length]
      idx.current++
      setItems(prev => [next, ...prev.slice(0, 2)])
    }, 2200)
    return () => clearInterval(t)
  }, [])

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <AnimatePresence mode="popLayout">
        {items.map((item, i) => (
          <motion.div
            key={`${item.text}-${i}`}
            layout
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1,  y: 0,   scale: 1    }}
            exit={{    opacity: 0,  y: 12,  scale: 0.97 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "12px 14px",
              borderRadius: "10px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <span style={{ fontSize: "14px", color: "#71717A", flexShrink: 0 }}>
              {item.icon}
            </span>
            <div style={{ minWidth: 0 }}>
              <p style={{ margin: 0, fontSize: "13px", fontWeight: 600, color: "#E4E4E7" }}>
                {item.text}
              </p>
              <p style={{ margin: 0, fontSize: "11px", color: "#52525B", marginTop: "2px" }}>
                {item.sub}
              </p>
            </div>
            {i === 0 && (
              <span
                style={{
                  marginLeft: "auto",
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: "#22C55E",
                  flexShrink: 0,
                  boxShadow: "0 0 8px rgba(34,197,94,0.6)",
                }}
              />
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

/* ═══════════════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════════════ */
const HERO_TEXTS = [
  "Real-time collaboration,",
  "Distributed teamwork,",
  "Offline-first workflows,",
  "Seamless synchronization,",
  "Resilient coordination,",
]

export default function LandingPage() {
  const [heroIdx, setHeroIdx] = useState(0)

  useEffect(() => {
    const t = setInterval(
      () => setHeroIdx(p => (p + 1) % HERO_TEXTS.length),
      2800
    )
    return () => clearInterval(t)
  }, [])

  /* shared styles */
  const W = { width: "100%", maxWidth: "1200px", margin: "0 auto" }

  const CARD: React.CSSProperties = {
    background: "rgba(255,255,255,0.025)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: "14px",
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0A0A0A",
        color: "#FAFAFA",
        fontFamily: "'Geist', 'DM Sans', ui-sans-serif, system-ui, sans-serif",
        position: "relative",
        overflowX: "hidden",
      }}
    >
     

      <div style={{ position: "relative", zIndex: 2 }}>

        {/* ══════════════════════════════════
            NAVBAR
        ══════════════════════════════════ */}
       <nav
  style={{
    position: "sticky",
    top: 0,
    zIndex: 50,
    borderBottom: "1px solid rgba(255,255,255,0.06)",
    background: "rgba(10,10,10,0.85)",
    backdropFilter: "blur(16px)",
  }}
>
  <div
    style={{
      ...W,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "16px 24px",
    }}
  >
    {/* Logo — no wrapper div, LogoMark has its own square */}
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <LogoWordmark/>
    
    </div>

    {/* Nav links */}
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <Link to="/login" style={{ textDecoration: "none" }}>
        <motion.div
          whileHover={{ color: "#FAFAFA" }}
          style={{
            padding: "8px 16px",
            borderRadius: "8px",
            color: "#71717A",
            fontSize: "13.5px",
            fontWeight: 500,
            cursor: "pointer",
            transition: "color 0.15s",
          }}
        >
          Sign in
        </motion.div>
      </Link>

      <Link to="/register" style={{ textDecoration: "none" }}>
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          style={{
            padding: "8px 18px",
            borderRadius: "8px",
            background: "#FAFAFA",
            color: "#0A0A0A",
            fontSize: "13.5px",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Get started
        </motion.div>
      </Link>
    </div>
  </div>
</nav>

        {/* ══════════════════════════════════
            HERO
        ══════════════════════════════════ */}
        <section
          style={{
            minHeight: "92vh",
            display: "flex",
            alignItems: "center",
            padding: "80px 24px 100px",
          }}
        >
          <div
            style={{
              ...W,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              alignItems: "center",
              gap: "80px",
            }}
          >
            {/* LEFT */}
            <div>
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "7px",
                  padding: "5px 12px 5px 8px",
                  borderRadius: "999px",
                  background: "rgba(34,197,94,0.08)",
                  border: "1px solid rgba(34,197,94,0.2)",
                  marginBottom: "28px",
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#22C55E",
                    display: "inline-block",
                    boxShadow: "0 0 8px rgba(34,197,94,0.7)",
                  }}
                />
                <span style={{ fontSize: "12px", color: "#4ADE80", fontWeight: 600, letterSpacing: "0.02em" }}>
                  Offline-first · Always synced
                </span>
              </motion.div>

              {/* Animated headline */}
              <div style={{ marginBottom: "8px", overflow: "hidden" }}>
                <AnimatePresence mode="wait">
                  <motion.h1
                    key={heroIdx}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      margin: 0,
                      fontSize: "clamp(38px, 5vw, 64px)",
                      fontWeight: 800,
                      letterSpacing: "-2.5px",
                      lineHeight: 1.0,
                      color: "#FAFAFA",
                    }}
                  >
                    {HERO_TEXTS[heroIdx]}
                  </motion.h1>
                </AnimatePresence>
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                style={{
                  margin: "0 0 28px",
                  fontSize: "clamp(38px, 5vw, 64px)",
                  fontWeight: 800,
                  letterSpacing: "-2.5px",
                  lineHeight: 1.0,
                  color: "#3F3F46",
                }}
              >
                even without Wi-Fi.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                style={{
                  margin: "0 0 40px",
                  fontSize: "16px",
                  lineHeight: 1.8,
                  color: "#71717A",
                  maxWidth: "500px",
                }}
              >
                NexusSync is a collaborative workspace that works even when
                your internet doesn't. Your work is saved instantly on your
                device and synced to your team the moment you reconnect.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}
              >
                <Link to="/register" style={{ textDecoration: "none" }}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                      padding: "12px 24px",
                      borderRadius: "10px",
                      background: "#FAFAFA",
                      color: "#0A0A0A",
                      fontSize: "14px",
                      fontWeight: 700,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    Start for free →
                  </motion.div>
                </Link>

                <Link to="/login" style={{ textDecoration: "none" }}>
                  <motion.div
                    whileHover={{ borderColor: "rgba(255,255,255,0.2)" }}
                    style={{
                      padding: "12px 24px",
                      borderRadius: "10px",
                      background: "transparent",
                      border: "1px solid rgba(255,255,255,0.09)",
                      color: "#A1A1AA",
                      fontSize: "14px",
                      fontWeight: 600,
                      cursor: "pointer",
                      transition: "border-color 0.15s",
                    }}
                  >
                    Sign in
                  </motion.div>
                </Link>
              </motion.div>
            </div>

            {/* RIGHT — live workspace card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              style={{ position: "relative" }}
            >
              {/* Glow behind card */}
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%,-50%)",
                  width: 360,
                  height: 360,
                  borderRadius: "50%",
                  background: "radial-gradient(circle, rgba(255,255,255,0.04), transparent 70%)",
                  filter: "blur(60px)",
                  pointerEvents: "none",
                }}
              />

              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                style={{
                  ...CARD,
                  padding: "24px",
                  position: "relative",
                }}
              >
                {/* Card header */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "20px",
                    paddingBottom: "16px",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <div>
                    <p style={{ margin: 0, fontSize: "11px", color: "#3F3F46", letterSpacing: "1.4px", textTransform: "uppercase", marginBottom: "4px" }}>
                      Workspace
                    </p>
                    <p style={{ margin: 0, fontSize: "17px", fontWeight: 700, color: "#E4E4E7", letterSpacing: "-0.4px" }}>
                      Nexus Team
                    </p>
                  </div>

                  <div style={{ display: "flex", gap: "8px" }}>
                    {["24 members", "128 tasks"].map(label => (
                      <div
                        key={label}
                        style={{
                          padding: "5px 10px",
                          borderRadius: "6px",
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid rgba(255,255,255,0.07)",
                          color: "#71717A",
                          fontSize: "11px",
                          fontWeight: 600,
                        }}
                      >
                        {label}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live feed */}
                <p style={{ margin: "0 0 12px", fontSize: "11px", color: "#3F3F46", letterSpacing: "1.2px", textTransform: "uppercase" }}>
                  Live activity
                </p>
                <LiveFeed />

                {/* Stats row */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "10px",
                    marginTop: "16px",
                  }}
                >
                  {[
                    { val: "99.9%", label: "Uptime"   },
                    { val: "<50ms", label: "Sync lag"  },
                    { val: "∞",     label: "Offline"   },
                  ].map(s => (
                    <div
                      key={s.label}
                      style={{
                        ...CARD,
                        padding: "14px",
                        textAlign: "center",
                      }}
                    >
                      <p style={{ margin: 0, fontSize: "18px", fontWeight: 800, color: "#E4E4E7", letterSpacing: "-0.5px" }}>
                        {s.val}
                      </p>
                      <p style={{ margin: "4px 0 0", fontSize: "10.5px", color: "#52525B", textTransform: "uppercase", letterSpacing: "0.8px" }}>
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ══════════════════════════════════
            WHAT IS IT — SIMPLE EXPLANATION
        ══════════════════════════════════ */}
        <section
          style={{
            padding: "100px 24px",
            borderTop: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div style={W}>
            <FadeIn>
              <p
                style={{
                  fontSize: "11px",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: "#3F3F46",
                  fontWeight: 600,
                  marginBottom: "20px",
                }}
              >
                How it works
              </p>

              <h2
                style={{
                  margin: "0 0 20px",
                  fontSize: "clamp(28px, 4vw, 44px)",
                  fontWeight: 800,
                  letterSpacing: "-1.5px",
                  color: "#FAFAFA",
                  maxWidth: "700px",
                  lineHeight: 1.1,
                }}
              >
                Work freely. Sync automatically.
              </h2>

              <p
                style={{
                  margin: "0 0 60px",
                  fontSize: "16px",
                  color: "#71717A",
                  lineHeight: 1.8,
                  maxWidth: "580px",
                }}
              >
                Most apps stop working the moment your internet drops.
                NexusSync doesn't — here's the simple idea behind it.
              </p>
            </FadeIn>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "16px",
              }}
            >
              {[
                {
                  step:  "01",
                  title: "You work, it saves instantly",
                  body:  "Every task you create or update is saved directly on your device — no waiting for a server, no loading spinners. It's instant.",
                  icon:  "◈",
                },
                {
                  step:  "02",
                  title: "Go offline, keep working",
                  body:  "No internet? No problem. NexusSync queues your changes locally using your browser's built-in storage (IndexedDB). You won't lose a thing.",
                  icon:  "◎",
                },
                {
                  step:  "03",
                  title: "Reconnect, everything syncs",
                  body:  "The moment your connection returns, a background engine silently pushes all your queued changes to the server and pulls in your teammates' updates.",
                  icon:  "⊙",
                },
              ].map((card, i) => (
                <FadeIn key={i} delay={i * 0.08}>
                  <motion.div
                    whileHover={{ y: -4, borderColor: "rgba(255,255,255,0.12)" }}
                    transition={{ duration: 0.2 }}
                    style={{
                      ...CARD,
                      padding: "28px",
                      height: "100%",
                      transition: "border-color 0.2s",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: "20px",
                      }}
                    >
                      <span style={{ fontSize: "20px", color: "#52525B" }}>{card.icon}</span>
                      <span
                        style={{
                          fontSize: "11px",
                          color: "#27272A",
                          fontWeight: 700,
                          letterSpacing: "1.2px",
                        }}
                      >
                        {card.step}
                      </span>
                    </div>

                    <h3
                      style={{
                        margin: "0 0 12px",
                        fontSize: "16px",
                        fontWeight: 700,
                        color: "#E4E4E7",
                        letterSpacing: "-0.3px",
                        lineHeight: 1.3,
                      }}
                    >
                      {card.title}
                    </h3>

                    <p
                      style={{
                        margin: 0,
                        fontSize: "13.5px",
                        color: "#71717A",
                        lineHeight: 1.75,
                      }}
                    >
                      {card.body}
                    </p>
                  </motion.div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════
            WHY I BUILT THIS
        ══════════════════════════════════ */}
        <section
          style={{
            padding: "100px 24px",
            borderTop: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div style={W}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.1fr 0.9fr",
                gap: "80px",
                alignItems: "start",
              }}
            >
              {/* Left */}
              <div>
                <FadeIn>
                  <p
                    style={{
                      fontSize: "11px",
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                      color: "#3F3F46",
                      fontWeight: 600,
                      marginBottom: "20px",
                    }}
                  >
                    Why I built this
                  </p>

                  <h2
                    style={{
                      margin: "0 0 24px",
                      fontSize: "clamp(26px, 3.5vw, 40px)",
                      fontWeight: 800,
                      letterSpacing: "-1.5px",
                      lineHeight: 1.1,
                      color: "#FAFAFA",
                    }}
                  >
                    Most tools fail when
                    the network fails.
                  </h2>
                </FadeIn>

                <FadeIn delay={0.05}>
                  <p style={{ margin: "0 0 16px", fontSize: "15px", color: "#71717A", lineHeight: 1.8 }}>
                    Think about Notion, Figma, Jira — they all go blank or
                    freeze the moment your Wi-Fi cuts out. You lose context,
                    momentum, and sometimes your work entirely.
                  </p>
                  <p style={{ margin: "0 0 16px", fontSize: "15px", color: "#71717A", lineHeight: 1.8 }}>
                    I built NexusSync to explore a different approach: what if
                    the app treated your device as the source of truth, and the
                    server as a sync target — not the other way around?
                  </p>
                  <p style={{ margin: "0 0 36px", fontSize: "15px", color: "#71717A", lineHeight: 1.8 }}>
                    That's the local-first architecture. Writes go to IndexedDB
                    first. A sync engine handles the rest in the background —
                    conflict resolution, retries, real-time push — all invisible
                    to the user.
                  </p>
                </FadeIn>
              </div>

              {/* Right — feature chips */}
              <FadeIn delay={0.1}>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", paddingTop: "52px" }}>
                  {[
                    { label: "Local-first writes",         detail: "Saved to IndexedDB before the server ever knows" },
                    { label: "Background sync engine",     detail: "Queued ops replay automatically on reconnect"     },
                    { label: "Real-time presence",         detail: "See who's online and what they're working on"     },
                    { label: "Conflict resolution",        detail: "Last-write-wins with operation log merge"         },
                    { label: "Role-based access",          detail: "Owner, Admin, Member permissions per workspace"   },
                  ].map((f, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ x: 4, borderColor: "rgba(255,255,255,0.12)" }}
                      transition={{ duration: 0.15 }}
                      style={{
                        ...CARD,
                        padding: "14px 16px",
                        transition: "border-color 0.15s",
                      }}
                    >
                      <p style={{ margin: 0, fontSize: "13.5px", fontWeight: 600, color: "#D4D4D8", marginBottom: "3px" }}>
                        {f.label}
                      </p>
                      <p style={{ margin: 0, fontSize: "12px", color: "#52525B" }}>
                        {f.detail}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════
            ABOUT — ARYAN
        ══════════════════════════════════ */}
        <section
          style={{
            padding: "100px 24px",
            borderTop: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div style={W}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 340px",
                gap: "80px",
                alignItems: "start",
              }}
            >
              {/* Left */}
              <div>
                <FadeIn>
                  <p
                    style={{
                      fontSize: "11px",
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                      color: "#3F3F46",
                      fontWeight: 600,
                      marginBottom: "20px",
                    }}
                  >
                    About the engineer
                  </p>

                  <h2
                    style={{
                      margin: "0 0 16px",
                      fontSize: "clamp(36px, 5vw, 60px)",
                      fontWeight: 800,
                      letterSpacing: "-2.5px",
                      lineHeight: 1.0,
                      color: "#FAFAFA",
                    }}
                  >
                    Aryan Mishra
                  </h2>

                  <p
                    style={{
                      margin: "0 0 28px",
                      fontSize: "15px",
                      color: "#52525B",
                      fontWeight: 500,
                    }}
                  >
                    Backend Engineer · Distributed Systems · Realtime Infrastructure
                  </p>
                </FadeIn>

                <FadeIn delay={0.05}>
                  <p style={{ margin: "0 0 14px", fontSize: "15px", color: "#71717A", lineHeight: 1.8, maxWidth: "640px" }}>
                    I build systems designed for real-world failure — unreliable networks,
                    concurrent writes, retries, and partial disconnections.
                  </p>
                  <p style={{ margin: "0 0 14px", fontSize: "15px", color: "#71717A", lineHeight: 1.8, maxWidth: "640px" }}>
                    My focus is on distributed systems, realtime synchronization, and
                    backend scalability — building infrastructure that stays stable under
                    pressure.
                  </p>
                  <p style={{ margin: "0 0 36px", fontSize: "15px", color: "#71717A", lineHeight: 1.8, maxWidth: "640px" }}>
                    NexusSync is a project built to demonstrate those ideas end-to-end —
                    from the sync engine and conflict resolution to the real-time WebSocket
                    presence layer and offline-first frontend.
                  </p>
                </FadeIn>

                {/* Tech stack */}
                <FadeIn delay={0.1}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "40px" }}>
                    {["Distributed Systems", "Node.js", "TypeScript", "MongoDB", "Redis", "WebSockets", "IndexedDB", "System Design"].map(tag => (
                      <span
                        key={tag}
                        style={{
                          padding: "6px 12px",
                          borderRadius: "6px",
                          background: "rgba(255,255,255,0.03)",
                          border: "1px solid rgba(255,255,255,0.07)",
                          color: "#71717A",
                          fontSize: "12.5px",
                          fontWeight: 500,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </FadeIn>

                {/* Contact card */}
                <FadeIn delay={0.12}>
                  <div
                    style={{
                      ...CARD,
                      padding: "28px",
                      borderRadius: "16px",
                    }}
                  >
                    <h3
                      style={{
                        margin: "0 0 8px",
                        fontSize: "18px",
                        fontWeight: 700,
                        letterSpacing: "-0.4px",
                        color: "#E4E4E7",
                      }}
                    >
                      Let's connect
                    </h3>
                    <p style={{ margin: "0 0 24px", fontSize: "13.5px", color: "#52525B", lineHeight: 1.6 }}>
                      Open to backend engineering, distributed systems, and full-stack opportunities.
                    </p>

                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                      {[
                        { label: "GitHub",   href: "https://github.com/aryan-494"                },
                        { label: "LinkedIn", href: "https://www.linkedin.com/in/aryan494/"        },
                        { label: "Resume",   href: "/Aryan_fullstack.pdf"                         },
                        { label: "Email",    href: "mailto:aryanwork494@gmail.com"                },
                      ].map(link => (
                        <a key={link.label} href={link.href} target="_blank" style={{ textDecoration: "none" }}>
                          <motion.div
                            whileHover={{ borderColor: "rgba(255,255,255,0.18)", color: "#E4E4E7" }}
                            transition={{ duration: 0.15 }}
                            style={{
                              padding: "8px 16px",
                              borderRadius: "8px",
                              background: "transparent",
                              border: "1px solid rgba(255,255,255,0.09)",
                              color: "#71717A",
                              fontSize: "13px",
                              fontWeight: 600,
                              cursor: "pointer",
                              transition: "border-color 0.15s, color 0.15s",
                            }}
                          >
                            {link.label} ↗
                          </motion.div>
                        </a>
                      ))}
                    </div>
                  </div>
                </FadeIn>
              </div>

              {/* Right — sticky photo */}
              <FadeIn delay={0.08}>
                <div style={{ position: "sticky", top: "100px" }}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25 }}
                    style={{
                      ...CARD,
                      padding: "12px",
                      borderRadius: "18px",
                    }}
                  >
                    <div
                      style={{
                        overflow: "hidden",
                        borderRadius: "12px",
                        background: "rgba(255,255,255,0.02)",
                      }}
                    >
                      <img
                        src="/Aryan.jpeg"
                        alt="Aryan Mishra"
                        style={{
                          width: "100%",
                          display: "block",
                          objectFit: "cover",
                          filter: "grayscale(15%)",
                        }}
                      />
                    </div>
                  </motion.div>

                  <p
                    style={{
                      marginTop: "14px",
                      fontSize: "11px",
                      color: "#27272A",
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                      lineHeight: 1.8,
                    }}
                  >
                    Building resilient backend systems &amp; realtime collaborative
                    infrastructure.
                  </p>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════
            CTA BANNER
        ══════════════════════════════════ */}
        <section
          style={{
            padding: "80px 24px",
            borderTop: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <FadeIn>
            <div
              style={{
                ...W,
                ...CARD,
                padding: "60px 48px",
                borderRadius: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "40px",
                flexWrap: "wrap",
              }}
            >
              <div>
                <h2
                  style={{
                    margin: "0 0 10px",
                    fontSize: "clamp(24px, 3.5vw, 36px)",
                    fontWeight: 800,
                    letterSpacing: "-1.2px",
                    color: "#FAFAFA",
                  }}
                >
                  Ready to try it yourself?
                </h2>
                <p style={{ margin: 0, fontSize: "15px", color: "#52525B" }}>
                  Create a workspace. Add tasks. Turn off your Wi-Fi and keep working.
                </p>
              </div>

              <Link to="/register" style={{ textDecoration: "none", flexShrink: 0 }}>
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    padding: "14px 28px",
                    borderRadius: "10px",
                    background: "#FAFAFA",
                    color: "#0A0A0A",
                    fontSize: "14px",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Get started free →
                </motion.div>
              </Link>
            </div>
          </FadeIn>
        </section>

        {/* ══════════════════════════════════
            FOOTER
        ══════════════════════════════════ */}
        <footer
          style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            padding: "28px 24px",
          }}
        >
          <div
            style={{
              ...W,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "16px",
              flexWrap: "wrap",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: "6px",
                  background: "#FAFAFA",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "11px",
                  fontWeight: 800,
                  color: "#000",
                  flexShrink: 0,
                }}
              >
                N
              </div>
              <span style={{ fontSize: "13px", color: "#3F3F46" }}>
                NexusSync — built by Aryan Mishra
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
              {[
                { label: "GitHub",   href: "https://github.com/aryan-494"           },
                { label: "LinkedIn", href: "https://www.linkedin.com/in/aryan494/"  },
              ].map(l => (
                <a key={l.label} href={l.href} target="_blank" style={{ textDecoration: "none" }}>
                  <span style={{ fontSize: "12.5px", color: "#3F3F46", transition: "color 0.15s" }}>
                    {l.label}
                  </span>
                </a>
              ))}

              <span style={{ fontSize: "12.5px", color: "#27272A" }}>
                © 2026
              </span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
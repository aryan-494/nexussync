import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"
import { SyncStatusIndicator } from "../components/SyncStatusIndicator"
 
/* ─────────────────────────────────────────────
   FLOATING PARTICLES (shared background)
───────────────────────────────────────────── */
function Particles() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {[...Array(22)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -28, 0], opacity: [0.1, 0.35, 0.1] }}
          transition={{ duration: 6 + i * 0.7, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute",
            top: `${(i * 37 + 11) % 100}%`,
            left: `${(i * 53 + 7) % 100}%`,
            width: (i % 3) + 1.5,
            height: (i % 3) + 1.5,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.85)",
          }}
        />
      ))}
    </div>
  )
}
 
/* ─────────────────────────────────────────────
   INFO ROW
───────────────────────────────────────────── */
function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "13px 0",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <span style={{ fontSize: "12.5px", color: "#52525B" }}>{label}</span>
      <span style={{ fontSize: "13px", color: "#A1A1AA", fontWeight: 500 }}>{value}</span>
    </div>
  )
}
 
/* ─────────────────────────────────────────────
   COMPONENT
───────────────────────────────────────────── */
export function Me() {
  const { user, logout, loading } = useAuth()
 
  const email       = user?.email ?? "No email"
  const username    = user?.email?.split("@")[0] ?? "User"
  const displayName = username.charAt(0).toUpperCase() + username.slice(1)
  const initial     = user?.email?.charAt(0)?.toUpperCase() ?? "U"
 
  /* ── LOADING ── */
  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#0A0A0A",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#3F3F46",
          fontSize: "13px",
          fontFamily: "'Geist', 'DM Sans', ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <Particles />
        Loading…
      </div>
    )
  }
 
  /* ── NOT AUTHENTICATED ── */
  if (!user) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#0A0A0A",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "'Geist', 'DM Sans', ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <Particles />
        <div style={{ textAlign: "center", position: "relative", zIndex: 2 }}>
          <p style={{ fontSize: "14px", color: "#52525B", marginBottom: "16px" }}>
            You're not signed in.
          </p>
          <Link
            to="/login"
            style={{
              fontSize: "13px",
              color: "#FAFAFA",
              fontWeight: 600,
              textDecoration: "none",
              padding: "9px 18px",
              borderRadius: "8px",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            Sign in →
          </Link>
        </div>
      </div>
    )
  }
 
  /* ── MAIN ── */
  return (
    <>
      <div
        style={{
          minHeight: "100vh",
          background: "#0A0A0A",
          color: "#FAFAFA",
          fontFamily: "'Geist', 'DM Sans', ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <Particles />
 
        {/* ── TOP NAV ── */}
        <header
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "18px 40px",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            position: "sticky",
            top: 0,
            zIndex: 10,
            background: "#0A0A0A",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ color: "#3F3F46", fontSize: "13px" }}>
              <Link to="/workspaces" style={{ color: "#3F3F46", textDecoration: "none" }}>
                Workspaces
              </Link>
            </span>
            <span style={{ color: "#27272A", fontSize: "13px" }}>/</span>
            <span style={{ color: "#A1A1AA", fontSize: "13px" }}>Account</span>
          </div>
 
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={logout}
            style={{
              padding: "8px 16px",
              borderRadius: "8px",
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.09)",
              color: "#71717A",
              fontSize: "13px",
              cursor: "pointer",
              fontWeight: 500,
            }}
          >
            Sign out
          </motion.button>
        </header>
 
        {/* ── BODY ── */}
        <main
          style={{
            position: "relative",
            zIndex: 2,
            maxWidth: "560px",
            margin: "0 auto",
            padding: "52px 24px 80px",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
          >
            {/* Page label */}
            <p
              style={{
                margin: "0 0 10px",
                fontSize: "11px",
                letterSpacing: "1.6px",
                textTransform: "uppercase",
                color: "#3F3F46",
                fontWeight: 600,
              }}
            >
              Account
            </p>
 
            <h1
              style={{
                margin: "0 0 40px",
                fontSize: "28px",
                fontWeight: 700,
                letterSpacing: "-0.8px",
                color: "#FAFAFA",
              }}
            >
              Profile
            </h1>
 
            {/* Avatar + name block */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "18px",
                marginBottom: "32px",
                padding: "20px",
                borderRadius: "14px",
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: "14px",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "#E4E4E7",
                  flexShrink: 0,
                }}
              >
                {initial}
              </div>
 
              <div>
                <p
                  style={{
                    margin: "0 0 4px",
                    fontSize: "16px",
                    fontWeight: 600,
                    color: "#E4E4E7",
                    letterSpacing: "-0.2px",
                  }}
                >
                  {displayName}
                </p>
                <p style={{ margin: 0, fontSize: "13px", color: "#52525B" }}>
                  {email}
                </p>
              </div>
 
              {/* Connected badge */}
              <div
                style={{
                  marginLeft: "auto",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "5px 10px",
                  borderRadius: "999px",
                  background: "rgba(34,197,94,0.08)",
                  border: "1px solid rgba(34,197,94,0.18)",
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#22C55E",
                    display: "inline-block",
                  }}
                />
                <span style={{ fontSize: "11px", color: "#4ADE80", fontWeight: 600 }}>
                  Active
                </span>
              </div>
            </div>
 
            {/* Detail rows */}
            <div
              style={{
                padding: "4px 0",
                marginBottom: "32px",
              }}
            >
              <InfoRow label="Email"    value={email} />
              <InfoRow label="Username" value={username} />
              <InfoRow label="Session"  value="Active" />
              <InfoRow label="Sync"     value="Connected" />
            </div>
 
            {/* Sign out button */}
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={logout}
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "10px",
                background: "rgba(239,68,68,0.07)",
                border: "1px solid rgba(239,68,68,0.15)",
                color: "#FCA5A5",
                fontSize: "13.5px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Sign out of NexusSync
            </motion.button>
          </motion.div>
        </main>
      </div>
 
      <SyncStatusIndicator />
    </>
  )
}
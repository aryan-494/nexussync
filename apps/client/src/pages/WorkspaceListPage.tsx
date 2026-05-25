import { Link } from "react-router-dom"
import { motion } from "framer-motion"
 
import { useWorkspace } from "../contexts/WorkspaceContext"
import { useAuth } from "../contexts/AuthContext"
import { LogoMark } from "../components/LogoMark"
 
const ROLE_CONFIG: Record<string, { color: string; bg: string; border: string }> = {
  OWNER:  { color: "#E4E4E7", bg: "rgba(255,255,255,0.06)", border: "rgba(255,255,255,0.1)"  },
  ADMIN:  { color: "#A78BFA", bg: "rgba(167,139,250,0.08)", border: "rgba(167,139,250,0.18)" },
  MEMBER: { color: "#52525B", bg: "transparent",            border: "rgba(255,255,255,0.07)" },
}
 
export default function WorkspaceListPage() {
  const { workspaces, loading } = useWorkspace()
  const { user } = useAuth()
 
  const username = user?.email?.split("@")[0] ?? "User"
  const initial  = user?.email?.charAt(0)?.toUpperCase() ?? "U"
 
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
        Loading…
      </div>
    )
  }
 
  /* ── PAGE ── */
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0A0A0A",
        color: "#FAFAFA",
        fontFamily: "'Geist', 'DM Sans', ui-sans-serif, system-ui, sans-serif",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ════════════════════════════════
          TOP NAV
      ════════════════════════════════ */}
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
        {/* Wordmark */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: "8px",
              background: "#FAFAFA",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <LogoMark/>
          </div>
          <span
            style={{
              fontSize: "14px",
              fontWeight: 600,
              color: "#E4E4E7",
              letterSpacing: "-0.2px",
            }}
          >
            Workspaces
          </span>
        </div>
 
        {/* Profile pill */}
        <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
          <Link
            to="/me"
            style={{
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "7px 12px 7px 7px",
              borderRadius: "999px",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.07)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "12px",
                fontWeight: 700,
                color: "#E4E4E7",
                flexShrink: 0,
              }}
            >
              {initial}
            </div>
            <span style={{ fontSize: "13px", color: "#A1A1AA", fontWeight: 500 }}>
              {username}
            </span>
            <span style={{ fontSize: "12px", color: "#3F3F46" }}>↗</span>
          </Link>
        </motion.div>
      </header>
 
      {/* ════════════════════════════════
          BODY
      ════════════════════════════════ */}
      <main style={{ flex: 1, padding: "52px 40px 80px", maxWidth: "960px" }}>
 
        {/* ── HEADING ── */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          style={{ marginBottom: "48px" }}
        >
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
            Dashboard
          </p>
 
          <h1
            style={{
              margin: "0 0 12px",
              fontSize: "32px",
              fontWeight: 700,
              letterSpacing: "-1px",
              color: "#FAFAFA",
            }}
          >
            Welcome back, {username}
          </h1>
 
          <p style={{ margin: 0, fontSize: "14px", color: "#52525B", lineHeight: 1.6 }}>
            Pick up where you left off or start something new.
          </p>
        </motion.div>
 
        {/* ── SECTION HEADER ── */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "20px",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: "13px",
              fontWeight: 600,
              color: "#71717A",
              letterSpacing: "0.02em",
            }}
          >
            Your workspaces
          </h2>
 
          <span
            style={{
              padding: "3px 10px",
              borderRadius: "999px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.07)",
              color: "#52525B",
              fontSize: "12px",
              fontWeight: 600,
            }}
          >
            {workspaces.length}
          </span>
        </div>
 
        {/* ── WORKSPACE LIST ── */}
        {workspaces.length === 0 ? (
          <div
            style={{
              padding: "60px 0",
              textAlign: "center",
              color: "#3F3F46",
              fontSize: "13px",
              border: "1px dashed rgba(255,255,255,0.06)",
              borderRadius: "14px",
            }}
          >
            No workspaces yet.
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {workspaces.map((workspace, index) => {
              const role = ROLE_CONFIG[workspace.role] ?? ROLE_CONFIG["MEMBER"]
 
              return (
                <motion.div
                  key={workspace.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, delay: index * 0.04 }}
                  whileHover={{ backgroundColor: "rgba(255,255,255,0.025)" }}
                  style={{
                    borderRadius: "12px",
                    background: "rgba(255,255,255,0.015)",
                    border: "1px solid rgba(255,255,255,0.055)",
                    overflow: "hidden",
                    transition: "background 0.15s",
                  }}
                >
                  <Link
                    to={`/w/${workspace.slug}/tasks`}
                    style={{ textDecoration: "none", display: "block", padding: "18px 20px" }}
                  >
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr auto",
                        alignItems: "center",
                        gap: "16px",
                      }}
                    >
                      {/* Left */}
                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            marginBottom: "6px",
                          }}
                        >
                          {/* Workspace initial avatar */}
                          <div
                            style={{
                              width: 32,
                              height: 32,
                              borderRadius: "8px",
                              background: "rgba(255,255,255,0.05)",
                              border: "1px solid rgba(255,255,255,0.08)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "13px",
                              fontWeight: 700,
                              color: "#A1A1AA",
                              flexShrink: 0,
                            }}
                          >
                            {workspace.name.charAt(0).toUpperCase()}
                          </div>
 
                          <p
                            style={{
                              margin: 0,
                              fontSize: "14.5px",
                              fontWeight: 600,
                              color: "#E4E4E7",
                              letterSpacing: "-0.2px",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {workspace.name}
                          </p>
                        </div>
 
                        <p
                          style={{
                            margin: "0 0 0 42px",
                            fontSize: "12.5px",
                            color: "#3F3F46",
                          }}
                        >
                          /{workspace.slug}
                        </p>
                      </div>
 
                      {/* Right */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                          flexShrink: 0,
                        }}
                      >
                        <span
                          style={{
                            padding: "4px 10px",
                            borderRadius: "6px",
                            background: role.bg,
                            border: `1px solid ${role.border}`,
                            color: role.color,
                            fontSize: "11px",
                            fontWeight: 600,
                            letterSpacing: "0.3px",
                          }}
                        >
                          {workspace.role}
                        </span>
 
                        <span style={{ color: "#27272A", fontSize: "16px" }}>→</span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}
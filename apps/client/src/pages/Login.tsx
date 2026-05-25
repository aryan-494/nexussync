import { useState } from "react"
import { Link, Navigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { useAuth } from "../contexts/AuthContext"
import { LogoMark } from "../components/LogoMark"
 
/* ─────────────────────────────────────────────
   FLOATING PARTICLES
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
          animate={{ y: [0, -28, 0], opacity: [0.08, 0.32, 0.08] }}
          transition={{ duration: 6 + i * 0.7, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute",
            top: `${(i * 37 + 11) % 100}%`,
            left: `${(i * 53 + 7) % 100}%`,
            width: (i % 3) + 1.5,
            height: (i % 3) + 1.5,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.9)",
          }}
        />
      ))}
    </div>
  )
}
 
/* ─────────────────────────────────────────────
   FIELD
───────────────────────────────────────────── */
function Field({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
}: {
  label: string
  type?: string
  placeholder: string
  value: string
  onChange: (v: string) => void
}) {
  const [focused, setFocused] = useState(false)
 
  return (
    <div style={{ marginBottom: "16px" }}>
      <label
        style={{
          display: "block",
          marginBottom: "8px",
          fontSize: "11.5px",
          fontWeight: 600,
          color: "#52525B",
          letterSpacing: "0.04em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: "100%",
          padding: "11px 14px",
          borderRadius: "9px",
          background: "rgba(255,255,255,0.03)",
          border: focused
            ? "1px solid rgba(255,255,255,0.2)"
            : "1px solid rgba(255,255,255,0.07)",
          color: "#E4E4E7",
          fontSize: "14px",
          outline: "none",
          transition: "border-color 0.15s",
          boxSizing: "border-box",
        }}
      />
    </div>
  )
}
 
/* ─────────────────────────────────────────────
   COMPONENT
───────────────────────────────────────────── */
export function Login() {
  const { login, isAuthenticated, loading } = useAuth()
 
  const [email, setEmail]       = useState("")
  const [password, setPassword] = useState("")
  const [error, setError]       = useState("")
 
  if (isAuthenticated) return <Navigate to="/workspaces" replace />
 
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    try {
      await login(email, password)
    } catch (err: any) {
      setError(err.message ?? "Login failed")
    }
  }
 
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0A0A0A",
        color: "#FAFAFA",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        fontFamily: "'Geist', 'DM Sans', ui-sans-serif, system-ui, sans-serif",
        position: "relative",
      }}
    >
      <Particles />
 
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        style={{ width: "100%", maxWidth: "400px", position: "relative", zIndex: 2 }}
      >
        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "32px",
          }}
        >
          <LogoMark/>
          <div>
            <p style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#E4E4E7" }}>
              NexusSync
            </p>
            <p style={{ margin: 0, fontSize: "11px", color: "#3F3F46" }}>
              Collaborative workspace
            </p>
          </div>
        </div>
 
        {/* Card */}
        <div
          style={{
            padding: "28px",
            borderRadius: "16px",
            background: "rgba(255,255,255,0.025)",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <div style={{ marginBottom: "24px" }}>
            <h2
              style={{
                margin: "0 0 6px",
                fontSize: "22px",
                fontWeight: 700,
                letterSpacing: "-0.5px",
                color: "#FAFAFA",
              }}
            >
              Welcome back
            </h2>
            <p style={{ margin: 0, fontSize: "13px", color: "#52525B" }}>
              Sign in to your account to continue.
            </p>
          </div>
 
          <form onSubmit={handleSubmit}>
            <Field
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={setEmail}
            />
            <Field
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={setPassword}
            />
 
            {/* Error */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  style={{
                    marginBottom: "16px",
                    padding: "10px 14px",
                    borderRadius: "8px",
                    background: "rgba(239,68,68,0.08)",
                    border: "1px solid rgba(239,68,68,0.18)",
                    color: "#FCA5A5",
                    fontSize: "13px",
                  }}
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>
 
            {/* Submit */}
            <motion.button
              type="submit"
              disabled={loading}
              whileTap={{ scale: 0.99 }}
              style={{
                width: "100%",
                padding: "11px",
                borderRadius: "9px",
                background: loading ? "rgba(255,255,255,0.6)" : "#FAFAFA",
                border: "none",
                color: "#0A0A0A",
                fontSize: "14px",
                fontWeight: 700,
                cursor: loading ? "not-allowed" : "pointer",
                transition: "opacity 0.15s",
                marginBottom: "16px",
              }}
            >
              {loading ? "Signing in…" : "Sign in"}
            </motion.button>
 
            <p
              style={{
                margin: 0,
                fontSize: "13px",
                color: "#3F3F46",
                textAlign: "center",
              }}
            >
              Don't have an account?{" "}
              <Link
                to="/register"
                style={{ color: "#A1A1AA", fontWeight: 600, textDecoration: "none" }}
              >
                Create one
              </Link>
            </p>
          </form>
        </div>
      </motion.div>
    </div>
  )
}
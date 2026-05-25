import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
 
type TaskView = {
  id: string
  title: string
  description?: string
  status: string
  priority: string
  assignedTo?: string | null
}
 
type Props = {
  task: TaskView
  canDelete: boolean
  onDelete: (id: string) => Promise<void>
  onStatusChange: (id: string, status: string) => Promise<void>
}
 
/* ─────────────────────────────────────────────
   HELPERS
───────────────────────────────────────────── */
 
const STATUS_CONFIG: Record<string, { label: string; color: string; dot: string }> = {
  BACKLOG:     { label: "Backlog",     color: "#52525B", dot: "#52525B" },
  IN_PROGRESS: { label: "In Progress", color: "#A78BFA", dot: "#A78BFA" },
  DONE:        { label: "Done",        color: "#34D399", dot: "#34D399" },
}
 
const PRIORITY_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  LOW:    { label: "Low",    color: "#52525B", bg: "transparent" },
  MEDIUM: { label: "Med",    color: "#EAB308", bg: "rgba(234,179,8,0.08)" },
  HIGH:   { label: "High",   color: "#EF4444", bg: "rgba(239,68,68,0.08)" },
}
 
function StatusDot({ status }: { status: string }) {
  const cfg = STATUS_CONFIG[status] ?? STATUS_CONFIG["BACKLOG"]
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        fontSize: "12px",
        color: cfg.color,
        fontWeight: 500,
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: cfg.dot,
          flexShrink: 0,
          display: "inline-block",
        }}
      />
      {cfg.label}
    </span>
  )
}
 
/* ─────────────────────────────────────────────
   COMPONENT
───────────────────────────────────────────── */
 
export function TaskItem({ task, canDelete, onDelete, onStatusChange }: Props) {
  const [expanded, setExpanded] = useState(false)
  const [deleting, setDeleting] = useState(false)
 
  const priority = PRIORITY_CONFIG[task.priority] ?? PRIORITY_CONFIG["LOW"]
 
  async function handleDelete() {
    setDeleting(true)
    await onDelete(task.id)
  }
 
  function handleStatusChange(e: React.ChangeEvent<HTMLSelectElement>) {
    onStatusChange(task.id, e.target.value)
  }
 
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: deleting ? 0 : 1, y: 0, height: deleting ? 0 : "auto" }}
      transition={{ type: "spring", stiffness: 300, damping: 28 }}
      style={{
        listStyle: "none",
        borderRadius: "12px",
        background: expanded
          ? "rgba(255,255,255,0.03)"
          : "rgba(255,255,255,0.015)",
        border: expanded
          ? "1px solid rgba(255,255,255,0.09)"
          : "1px solid rgba(255,255,255,0.055)",
        overflow: "hidden",
        marginBottom: "8px",
        transition: "background 0.2s, border-color 0.2s",
      }}
    >
      {/* ── ROW / HEADER ── */}
      <button
        onClick={() => setExpanded(!expanded)}
        style={{
          width: "100%",
          padding: "14px 18px",
          border: "none",
          background: "transparent",
          cursor: "pointer",
          display: "grid",
          gridTemplateColumns: "1fr auto",
          alignItems: "center",
          gap: "16px",
          textAlign: "left",
        }}
      >
        {/* LEFT — title + meta */}
        <div style={{ minWidth: 0 }}>
          <p
            style={{
              margin: 0,
              fontSize: "14px",
              fontWeight: 500,
              color: "#E4E4E7",
              letterSpacing: "-0.1px",
              lineHeight: 1.4,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {task.title}
          </p>
 
          <div
            style={{
              marginTop: "7px",
              display: "flex",
              alignItems: "center",
              gap: "16px",
              flexWrap: "wrap",
            }}
          >
            <StatusDot status={task.status} />
 
            {task.assignedTo && (
              <span
                style={{
                  fontSize: "12px",
                  color: "#3F3F46",
                  fontWeight: 500,
                }}
              >
                @{task.assignedTo}
              </span>
            )}
          </div>
        </div>
 
        {/* RIGHT — priority + chevron */}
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
              padding: "3px 9px",
              borderRadius: "6px",
              background: priority.bg,
              color: priority.color,
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.3px",
              border: `1px solid ${priority.color}22`,
            }}
          >
            {priority.label}
          </span>
 
          <motion.span
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            style={{
              color: "#3F3F46",
              fontSize: "12px",
              display: "flex",
              alignItems: "center",
            }}
          >
            ▾
          </motion.span>
        </div>
      </button>
 
      {/* ── EXPANDED PANEL ── */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            style={{ overflow: "hidden" }}
          >
            <div
              style={{
                padding: "16px 18px 18px",
                borderTop: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              {/* Description */}
              {task.description ? (
                <p
                  style={{
                    margin: "0 0 16px",
                    color: "#71717A",
                    fontSize: "13px",
                    lineHeight: 1.75,
                  }}
                >
                  {task.description}
                </p>
              ) : (
                <p
                  style={{
                    margin: "0 0 16px",
                    color: "#3F3F46",
                    fontSize: "13px",
                    fontStyle: "italic",
                  }}
                >
                  No description provided.
                </p>
              )}
 
              {/* Controls row */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                  flexWrap: "wrap",
                }}
              >
                {/* Status select + assignee */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    flexWrap: "wrap",
                  }}
                >
                  <select
                    value={task.status}
                    onChange={handleStatusChange}
                    style={{
                      padding: "7px 10px",
                      borderRadius: "8px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "#D4D4D8",
                      fontSize: "12.5px",
                      outline: "none",
                      cursor: "pointer",
                      appearance: "none",
                      WebkitAppearance: "none",
                    }}
                  >
                    <option value="BACKLOG">Backlog</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="DONE">Done</option>
                  </select>
 
                  {task.assignedTo && (
                    <span
                      style={{
                        padding: "7px 10px",
                        borderRadius: "8px",
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.06)",
                        color: "#52525B",
                        fontSize: "12.5px",
                      }}
                    >
                      @{task.assignedTo}
                    </span>
                  )}
                </div>
 
                {/* Delete */}
                {canDelete && (
                  <motion.button
                    whileHover={{ color: "#FCA5A5" }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleDelete}
                    disabled={deleting}
                    style={{
                      padding: "7px 12px",
                      borderRadius: "8px",
                      background: "transparent",
                      border: "1px solid rgba(255,255,255,0.07)",
                      color: "#52525B",
                      fontSize: "12.5px",
                      cursor: "pointer",
                      transition: "color 0.15s",
                    }}
                  >
                    {deleting ? "Deleting…" : "Delete"}
                  </motion.button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  )
}
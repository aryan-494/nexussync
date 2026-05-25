import { useParams, Navigate} from "react-router-dom"
import { useWorkspace } from "../contexts/WorkspaceContext"
import { TaskForm } from "../modules/tasks/TaskForm"
import { TaskList } from "../modules/tasks/TaskList"
import { useTasks } from "../modules/tasks/useTasks"
import type { AppError } from "../api/http"

import { hydrateWorkspace } from "../local/hydration/hydrateWorkspace"
import { useSyncStatus } from "../local/sync/syncState"
import { updateTaskLocal } from "../local/repositories/taskRepository"

import { useEffect, useState } from "react"
import { getSocket } from "../realtime/socket"
import { triggerPullSync } from "../local/sync/syncEngine"

import { motion, AnimatePresence } from "framer-motion"

/* ─────────────────────────────────────────────
   SIDEBAR NAV ITEM
───────────────────────────────────────────── */
function SideNavItem({
  icon,
  label,
  active,
  onClick,
}: {
  icon: string
  label: string
  active?: boolean
  onClick?: () => void
}) {
  return (
    <button
      onClick={onClick}
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "10px 14px",
        borderRadius: "10px",
        background: active
          ? "rgba(255,255,255,0.07)"
          : "transparent",
        border: "none",
        color: active ? "#FAFAFA" : "#71717A",
        fontSize: "13.5px",
        fontWeight: active ? 600 : 400,
        cursor: "pointer",
        textAlign: "left",
        transition: "all 0.15s ease",
        letterSpacing: "0.01em",
      }}
    >
      <span style={{ fontSize: "15px", opacity: 0.85 }}>{icon}</span>
      {label}
    </button>
  )
}

/* ─────────────────────────────────────────────
   STATUS DOT
───────────────────────────────────────────── */
function StatusDot({ status }: { status: string }) {
  const color =
    status === "Synced"
      ? "#22C55E"
      : status === "Syncing..."
      ? "#EAB308"
      : status === "Offline"
      ? "#EF4444"
      : "#EF4444"

  return (
    <span
      style={{
        display: "inline-block",
        width: 7,
        height: 7,
        borderRadius: "50%",
        background: color,
        marginRight: 7,
        flexShrink: 0,
      }}
    />
  )
}

/* ─────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────── */
export function TaskPage() {
  const { slug } = useParams<{ slug: string }>()

  const [onlineUsers, setOnlineUsers] = useState<string[]>([])
  const [showCreateTask, setShowCreateTask] = useState(false)
  const [activeTab, setActiveTab] = useState<"tasks" | "members" | "settings">(
    "tasks"
  )

  const { getWorkspaceBySlug, loading: workspaceLoading } = useWorkspace()

  const {
    loading,
    error,
    page,
    setPage,
    total,
    limit,
    loadTasks,
    handleCreate,
    handleDelete,
  } = useTasks(slug!)

  const syncStatus = useSyncStatus()

  /* ── HYDRATION + SOCKET ── */
  useEffect(() => {
    if (!slug) return
    let isMounted = true

    async function init() {
      try {
        await hydrateWorkspace(slug!)
      } catch (err) {
        console.error("Hydration failed:", err)
      }
    }
    init()

    const socket = getSocket()
    socket.emit("JOIN_WORKSPACE", slug)

    const handleReconnect = () => {
      socket.emit("JOIN_WORKSPACE", slug)
      triggerPullSync(slug)
    }
    socket.on("connect", handleReconnect)

    const handlePresence = (data: any) => {
      if (!isMounted) return
      if (data.workspaceSlug === slug) setOnlineUsers(data.users)
    }
    socket.on("PRESENCE_UPDATE", handlePresence)

    return () => {
      isMounted = false
      socket.off("PRESENCE_UPDATE", handlePresence)
      socket.off("connect", handleReconnect)
      socket.emit("LEAVE_WORKSPACE", slug)
    }
  }, [slug])

  /* ── GUARDS ── */
  if (!slug) return <Navigate to="/workspaces" replace />
  if (workspaceLoading)
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#000",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#52525B",
          fontSize: "13px",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        Loading…
      </div>
    )

  const workspace = getWorkspaceBySlug(slug)
  if (!workspace) return <Navigate to="/workspaces" replace />

  /* ── DERIVED ── */
  const totalPages = Math.ceil(total / limit)
  const readableStatus =
    syncStatus === "idle"
      ? "Synced"
      : syncStatus === "syncing"
      ? "Syncing..."
      : syncStatus === "offline"
      ? "Offline"
      : "Error"

  /* ── HANDLERS ── */
  async function handleStatusChange(id: string, status: string) {
    if (!slug) return
    await updateTaskLocal(slug, id, { status })
  }

  /* ── UI ── */
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        background: "#0A0A0A",
        color: "#FAFAFA",
        fontFamily:
          "'Geist', 'DM Sans', ui-sans-serif, system-ui, sans-serif",
      }}
    >
      {/* ════════════════════════════════
          SIDEBAR
      ════════════════════════════════ */}
      <aside
        style={{
          width: 228,
          flexShrink: 0,
          borderRight: "1px solid rgba(255,255,255,0.06)",
          display: "flex",
          flexDirection: "column",
          padding: "24px 16px",
          gap: 0,
          position: "sticky",
          top: 0,
          height: "100vh",
          overflowY: "auto",
        }}
      >
        {/* Logo / App name */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "4px 14px 24px",
            borderBottom: "1px solid rgba(255,255,255,0.05)",
            marginBottom: "20px",
          }}
        >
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
            <span style={{ color: "#000", fontSize: "13px", fontWeight: 800 }}>
              W
            </span>
          </div>
          <div>
            <p
              style={{
                margin: 0,
                fontSize: "13px",
                fontWeight: 600,
                color: "#FAFAFA",
                lineHeight: 1.3,
                maxWidth: 130,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {workspace.name}
            </p>
            <p
              style={{
                margin: 0,
                fontSize: "11px",
                color: "#52525B",
                lineHeight: 1,
                marginTop: 2,
              }}
            >
              {workspace.role}
            </p>
          </div>
        </div>

        {/* Nav section */}
        <p
          style={{
            margin: "0 0 8px 14px",
            fontSize: "10px",
            letterSpacing: "1.4px",
            textTransform: "uppercase",
            color: "#3F3F46",
            fontWeight: 600,
          }}
        >
          Workspace
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          <SideNavItem
            icon="◈"
            label="Tasks"
            active={activeTab === "tasks"}
            onClick={() => setActiveTab("tasks")}
          />
          <SideNavItem
            icon="◎"
            label="Members"
            active={activeTab === "members"}
            onClick={() => setActiveTab("members")}
          />
          <SideNavItem
            icon="⊙"
            label="Settings"
            active={activeTab === "settings"}
            onClick={() => setActiveTab("settings")}
          />
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.05)",
            marginTop: "20px",
            paddingTop: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "2px",
          }}
        >
          <p
            style={{
              margin: "0 0 8px 14px",
              fontSize: "10px",
              letterSpacing: "1.4px",
              textTransform: "uppercase",
              color: "#3F3F46",
              fontWeight: 600,
            }}
          >
            Views
          </p>
          <SideNavItem icon="▤" label="Board" />
          <SideNavItem icon="▦" label="Timeline" />
          <SideNavItem icon="▣" label="Calendar" />
        </div>

        {/* Bottom status */}
        <div style={{ marginTop: "auto", paddingTop: "20px" }}>
          <div
            style={{
              padding: "12px 14px",
              borderRadius: "10px",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.05)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "8px",
              }}
            >
              <StatusDot status={readableStatus} />
              <span style={{ fontSize: "12px", color: "#A1A1AA" }}>
                {readableStatus}
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center" }}>
              <span
                style={{
                  display: "inline-block",
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: "#3B82F6",
                  marginRight: 7,
                  flexShrink: 0,
                }}
              />
              <span style={{ fontSize: "12px", color: "#A1A1AA" }}>
                {onlineUsers.length} online
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* ════════════════════════════════
          MAIN CONTENT
      ════════════════════════════════ */}
      <main
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
          overflowY: "auto",
        }}
      >
        {/* ── TOP BAR ── */}
        <header
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "18px 36px",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            position: "sticky",
            top: 0,
            zIndex: 10,
            background: "#0A0A0A",
            backdropFilter: "blur(12px)",
          }}
        >
          {/* Breadcrumb */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ color: "#3F3F46", fontSize: "13px" }}>
              Workspaces
            </span>
            <span style={{ color: "#27272A", fontSize: "13px" }}>/</span>
            <span
              style={{
                color: "#FAFAFA",
                fontSize: "13px",
                fontWeight: 500,
              }}
            >
              {workspace.name}
            </span>
            <span style={{ color: "#27272A", fontSize: "13px" }}>/</span>
            <span
              style={{
                color: "#A1A1AA",
                fontSize: "13px",
                textTransform: "capitalize",
              }}
            >
              {activeTab}
            </span>
          </div>

          {/* Actions */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowCreateTask(!showCreateTask)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "9px 16px",
              borderRadius: "9px",
              background: "#FAFAFA",
              border: "none",
              color: "#0A0A0A",
              fontSize: "13px",
              fontWeight: 600,
              cursor: "pointer",
              letterSpacing: "0.01em",
            }}
          >
            <span style={{ fontSize: "16px", lineHeight: 1 }}>+</span>
            New Task
          </motion.button>
        </header>

        {/* ── PAGE BODY ── */}
        <div
          style={{
            flex: 1,
            padding: "36px",
            maxWidth: "900px",
            width: "100%",
          }}
        >
          {/* Page heading */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            style={{ marginBottom: "32px" }}
          >
            <h1
              style={{
                margin: "0 0 6px",
                fontSize: "26px",
                fontWeight: 700,
                letterSpacing: "-0.6px",
                color: "#FAFAFA",
              }}
            >
              Tasks
            </h1>
            <p style={{ margin: 0, fontSize: "13.5px", color: "#52525B" }}>
              {total > 0 ? `${total} task${total !== 1 ? "s" : ""} in this workspace` : "No tasks yet — create one to get started."}
            </p>
          </motion.div>

          {/* ── CREATE TASK PANEL ── */}
          <AnimatePresence>
            {showCreateTask && (
              <motion.div
                initial={{ opacity: 0, height: 0, y: -6 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: -6 }}
                transition={{ duration: 0.28 }}
                style={{ overflow: "hidden", marginBottom: "24px" }}
              >
                <div
                  style={{
                    padding: "24px",
                    borderRadius: "14px",
                    background: "rgba(255,255,255,0.025)",
                    border: "1px solid rgba(255,255,255,0.07)",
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
                    <h2
                      style={{
                        margin: 0,
                        fontSize: "14px",
                        fontWeight: 600,
                        color: "#FAFAFA",
                      }}
                    >
                      New Task
                    </h2>
                    <button
                      onClick={() => setShowCreateTask(false)}
                      style={{
                        background: "none",
                        border: "none",
                        color: "#52525B",
                        cursor: "pointer",
                        fontSize: "18px",
                        lineHeight: 1,
                        padding: "2px 6px",
                        borderRadius: "6px",
                      }}
                    >
                      ×
                    </button>
                  </div>
                  <TaskForm onCreate={handleCreate} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── TASK LIST ── */}
          <div>
            {loading ? (
              <div
                style={{
                  padding: "80px 0",
                  textAlign: "center",
                  color: "#3F3F46",
                  fontSize: "13px",
                }}
              >
                Loading tasks…
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.22 }}
              >
                <TaskList
                  workspaceSlug={slug}
                  canDelete={workspace.role === "OWNER"}
                  onDelete={handleDelete}
                  onStatusChange={handleStatusChange}
                />
              </motion.div>
            )}
          </div>

          {/* ── ERROR ── */}
          {error && (
            <div
              style={{
                marginTop: "20px",
                padding: "14px 18px",
                borderRadius: "10px",
                background: "rgba(239,68,68,0.08)",
                border: "1px solid rgba(239,68,68,0.18)",
                color: "#FCA5A5",
                fontSize: "13px",
              }}
            >
              {(error as AppError).message}
            </div>
          )}

          {/* ── PAGINATION ── */}
          {totalPages > 1 && (
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: "32px",
                paddingTop: "24px",
                borderTop: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <button
                disabled={page === 1}
                onClick={() => {
                  const next = page - 1
                  setPage(next)
                  loadTasks(next)
                }}
                style={{
                  padding: "8px 16px",
                  borderRadius: "8px",
                  background: "transparent",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: page === 1 ? "#3F3F46" : "#A1A1AA",
                  fontSize: "13px",
                  cursor: page === 1 ? "not-allowed" : "pointer",
                  transition: "all 0.15s",
                }}
              >
                ← Previous
              </button>

              <span style={{ color: "#52525B", fontSize: "12px" }}>
                Page {page} of {totalPages}
              </span>

              <button
                disabled={page === totalPages}
                onClick={() => {
                  const next = page + 1
                  setPage(next)
                  loadTasks(next)
                }}
                style={{
                  padding: "8px 16px",
                  borderRadius: "8px",
                  background:
                    page === totalPages
                      ? "rgba(255,255,255,0.04)"
                      : "#FAFAFA",
                  border: "none",
                  color: page === totalPages ? "#3F3F46" : "#0A0A0A",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: page === totalPages ? "not-allowed" : "pointer",
                  transition: "all 0.15s",
                }}
              >
                Next →
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

import { motion } from "framer-motion"
import { useSyncStatus } from "../local/sync/syncState"

export function SyncStatusIndicator() {
  const status = useSyncStatus()

  let label = ""
  let color = ""

  switch (status) {
    case "idle":
      label = "Synced"
      color = "#B3B3B3"
      break

    case "syncing":
      label = "Syncing..."
      color = "#E0E0E0"
      break

    case "offline":
      label = "Offline"
      color = "#848484"
      break

    case "error":
      label = "Error"
      color = "#565656"
      break
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,

        padding: "10px 16px",
        borderRadius: "18px",

        background: "rgba(43, 43, 43, 0.72)",

        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",

        border: "1px solid rgba(255,255,255,0.08)",

        color: "#E0E0E0",

        fontSize: "13px",
        fontWeight: 500,
        letterSpacing: "0.3px",

        display: "flex",
        alignItems: "center",
        gap: "10px",

        boxShadow:
          "0 10px 30px rgba(0,0,0,0.28)",

        zIndex: 999
      }}
      whileHover={{
        y: -2,
        scale: 1.02
      }}
    >
      <motion.span
        animate={{
          opacity: [0.5, 1, 0.5],
          scale: [1, 1.15, 1]
        }}
        transition={{
          repeat: Infinity,
          duration: 2
        }}
        style={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: color,

          boxShadow: `0 0 12px ${color}`
        }}
      />

      {label}
    </motion.div>
  )
}
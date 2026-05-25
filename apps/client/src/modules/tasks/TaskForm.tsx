import { motion } from "framer-motion"
import { useState } from "react"

type Props = {
  onCreate: (
    title: string,
    description?: string,
    priority?: string
  ) => Promise<void>
}

export function TaskForm({ onCreate }: Props) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [priority, setPriority] = useState("MEDIUM")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    if (!title.trim()) return

    try {
      setLoading(true)

      await onCreate(
        title,
        description || undefined,
        priority
      )

      setTitle("")
      setDescription("")
      setPriority("MEDIUM")
    } finally {
      setLoading(false)
    }
  }

  const priorities = {
    LOW: {
      label: "Low",
      glow: "rgba(255,255,255,0.12)"
    },
    MEDIUM: {
      label: "Medium",
      glow: "rgba(255,255,255,0.22)"
    },
    HIGH: {
      label: "High",
      glow: "rgba(255,255,255,0.32)"
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "18px"
      }}
    >
      {/* TITLE */}
      <div>
        <label
          style={{
            display: "block",

            marginBottom: "10px",

            color: "#71717A",

            fontSize: "11px",

            letterSpacing: "1.4px",

            textTransform: "uppercase"
          }}
        >
          Task Title
        </label>

        <input
          placeholder="Design workspace interactions..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            width: "100%",

            padding: "18px 18px",

            borderRadius: "18px",

            background:
              "rgba(255,255,255,0.025)",

            border:
              "1px solid rgba(255,255,255,0.06)",

            color: "#FAFAFA",

            fontSize: "15px",

            outline: "none",

            transition: "all 0.28s ease",

            backdropFilter: "blur(10px)"
          }}
        />
      </div>

      {/* DESCRIPTION */}
      <div>
        <label
          style={{
            display: "block",

            marginBottom: "10px",

            color: "#71717A",

            fontSize: "11px",

            letterSpacing: "1.4px",

            textTransform: "uppercase"
          }}
        >
          Description
        </label>

        <textarea
          placeholder="Write something meaningful for your collaborators..."
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
          rows={5}
          style={{
            width: "100%",

            resize: "none",

            padding: "18px",

            borderRadius: "18px",

            background:
              "rgba(255,255,255,0.025)",

            border:
              "1px solid rgba(255,255,255,0.06)",

            color: "#FAFAFA",

            fontSize: "15px",

            lineHeight: 1.8,

            outline: "none",

            transition: "all 0.28s ease",

            backdropFilter: "blur(10px)"
          }}
        />
      </div>

      {/* PRIORITY */}
      <div>
        <label
          style={{
            display: "block",

            marginBottom: "14px",

            color: "#71717A",

            fontSize: "11px",

            letterSpacing: "1.4px",

            textTransform: "uppercase"
          }}
        >
          Priority
        </label>

        <div
          style={{
            display: "flex",
            gap: "12px"
          }}
        >
          {Object.entries(priorities).map(
            ([key, value]) => (
              <motion.button
                key={key}
                type="button"
                whileHover={{
                  y: -2
                }}
                whileTap={{
                  scale: 0.98
                }}
                onClick={() =>
                  setPriority(key)
                }
                style={{
                  padding: "12px 18px",

                  borderRadius: "16px",

                  border:
                    priority === key
                      ? "1px solid rgba(255,255,255,0.12)"
                      : "1px solid rgba(255,255,255,0.05)",

                  background:
                    priority === key
                      ? value.glow
                      : "rgba(255,255,255,0.025)",

                  color:
                    priority === key
                      ? "#FFFFFF"
                      : "#A1A1AA",

                  fontWeight: 600,

                  fontSize: "13px",

                  cursor: "pointer",

                  transition: "all 0.25s ease",

                  backdropFilter: "blur(10px)"
                }}
              >
                {value.label}
              </motion.button>
            )
          )}
        </div>
      </div>

      {/* ACTIONS */}
      <div
        style={{
          display: "flex",

          justifyContent: "space-between",

          alignItems: "center",

          marginTop: "10px"
        }}
      >
        <p
          style={{
            color: "#71717A",

            fontSize: "13px",

            margin: 0
          }}
        >
          Everything syncs in real time.
        </p>

        <motion.button
          type="submit"
          disabled={loading}
          whileHover={{
            y: -1
          }}
          whileTap={{
            scale: 0.98
          }}
          style={{
            padding: "14px 22px",

            borderRadius: "16px",

            border: "none",

            background: "#FFFFFF",

            color: "#000000",

            fontWeight: 700,

            fontSize: "14px",

            cursor: "pointer",

            transition: "all 0.28s ease",

            opacity: loading ? 0.7 : 1
          }}
        >
          {loading
            ? "Creating..."
            : "Create Task"}
        </motion.button>
      </div>
    </form>
  )
}
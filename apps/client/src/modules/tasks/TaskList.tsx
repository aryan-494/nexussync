import { motion } from "framer-motion"
import { useTasksLocal } from "../../local/hooks/useTasksLocal"
import { TaskItem } from "./TaskItem"

type Props = {
  workspaceSlug: string
  canDelete: boolean
  onDelete: (id: string) => Promise<void>
  onStatusChange: (
    id: string,
    status: string
  ) => Promise<void>
}

export function TaskList({
  workspaceSlug,
  canDelete,
  onDelete,
  onStatusChange
}: Props) {
  const tasks =
    useTasksLocal(workspaceSlug)

  /* =================================
      EMPTY STATE
  ================================= */

  if (!tasks || tasks.length === 0) {
    return (
      <motion.div
        initial={{
          opacity: 0,
          y: 10
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 0.3
        }}
        style={{
          maxWidth: "920px",

          margin: "0 auto",

          padding: "80px 24px",

          borderRadius: "22px",

          background:
            "rgba(255,255,255,0.02)",

          border:
            "1px solid rgba(255,255,255,0.05)",

          backdropFilter: "blur(12px)",

          textAlign: "center",

          position: "relative",

          overflow: "hidden"
        }}
      >
        {/* Ambient Glow */}
        <div
          style={{
            position: "absolute",

            top: -120,
            right: -120,

            width: 240,
            height: 240,

            borderRadius: "50%",

            background:
              "radial-gradient(circle, rgba(255,255,255,0.05), transparent 70%)",

            pointerEvents: "none"
          }}
        />

        <motion.div
          animate={{
            y: [0, -8, 0]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            fontSize: "34px",

            marginBottom: "18px"
          }}
        >
          ✦
        </motion.div>

        <h2
          style={{
            margin: 0,

            color: "#FAFAFA",

            fontSize: "24px",

            fontWeight: 700,

            letterSpacing: "-1px",

            marginBottom: "12px"
          }}
        >
          No tasks yet
        </h2>

        <p
          style={{
            margin: 0,

            color: "#71717A",

            fontSize: "15px",

            lineHeight: 1.8,

            maxWidth: "520px",

            marginInline: "auto"
          }}
        >
          Start building your workspace by
          creating your first collaborative
          task.
        </p>
      </motion.div>
    )
  }

  /* =================================
      TASK LIST
  ================================= */

  return (
    <motion.ul
      initial={{
        opacity: 0
      }}
      animate={{
        opacity: 1
      }}
      transition={{
        duration: 0.28
      }}
      style={{
        padding: 0,

        margin: 0,

        display: "flex",

        flexDirection: "column",

        gap: "2px",

        listStyle: "none"
      }}
    >
      {tasks.map((task, index) => (
        <motion.div
          key={task.id}
          initial={{
            opacity: 0,
            y: 10
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.25,
            delay: index * 0.04
          }}
        >
          <TaskItem
            task={{
              id: task.id,
              title: task.title,
              description:
                task.description,

              status: task.status,

              priority:
                task.priority ??
                "MEDIUM",

              assignedTo:
                task.assignedTo ??
                null
            }}
            canDelete={canDelete}
            onDelete={onDelete}
            onStatusChange={
              onStatusChange
            }
          />
        </motion.div>
      ))}
    </motion.ul>
  )
}
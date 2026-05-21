import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { useWorkspace } from "../contexts/WorkspaceContext"

export default function WorkspaceListPage() {
  const { workspaces, loading } = useWorkspace()

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#000000",

          display: "flex",
          alignItems: "center",
          justifyContent: "center",

          color: "#FAFAFA",

          fontFamily:
            "Inter, ui-sans-serif, system-ui, sans-serif"
        }}
      >
        Loading workspace...
      </div>
    )
  }

  return (
    <div
      style={{
        minHeight: "100vh",

        background: "#000000",

        color: "#FAFAFA",

        fontFamily:
          "Inter, ui-sans-serif, system-ui, sans-serif",

        position: "relative",

        overflow: "hidden"
      }}
    >
      {/* =========================================
          CINEMATIC BACKGROUND
      ========================================= */}

      <div
        style={{
          position: "fixed",
          inset: 0,

          zIndex: 0,

          overflow: "hidden",

          pointerEvents: "none",

          opacity: 0.18
        }}
      >
        {/* Orbit 1 */}
        <motion.div
          animate={{
            rotate: 360
          }}
          transition={{
            duration: 42,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            position: "absolute",

            top: "8%",
            left: "16%",

            width: 520,
            height: 520,

            borderRadius: "50%",

            border:
              "1px dashed rgba(255,255,255,0.12)"
          }}
        >
          <div
            style={{
              position: "absolute",

              top: -4,
              left: "50%",

              width: 8,
              height: 8,

              borderRadius: "50%",

              background: "#FFFFFF",

              boxShadow:
                "0 0 12px rgba(255,255,255,0.9)"
            }}
          />
        </motion.div>

        {/* Orbit 2 */}
        <motion.div
          animate={{
            rotate: -360
          }}
          transition={{
            duration: 58,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            position: "absolute",

            bottom: "-8%",
            left: "4%",

            width: 760,
            height: 420,

            borderRadius: "50%",

            border:
              "1px dashed rgba(255,255,255,0.08)",

            transform: "rotate(22deg)"
          }}
        >
          <div
            style={{
              position: "absolute",

              top: "50%",
              right: -4,

              width: 7,
              height: 7,

              borderRadius: "50%",

              background: "#FFFFFF",

              boxShadow:
                "0 0 10px rgba(255,255,255,0.8)"
            }}
          />
        </motion.div>

        {/* Orbit 3 */}
        <motion.div
          animate={{
            rotate: 360
          }}
          transition={{
            duration: 76,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            position: "absolute",

            top: "10%",
            right: "-10%",

            width: 640,
            height: 400,

            borderRadius: "50%",

            border:
              "1px dashed rgba(255,255,255,0.08)",

            transform: "rotate(-18deg)"
          }}
        >
          <div
            style={{
              position: "absolute",

              bottom: 20,
              left: "14%",

              width: 8,
              height: 8,

              borderRadius: "50%",

              background: "#FFFFFF",

              boxShadow:
                "0 0 10px rgba(255,255,255,0.9)"
            }}
          />
        </motion.div>

        {/* Floating Particles */}
        {[...Array(24)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -30, 0],
              opacity: [0.15, 0.45, 0.15]
            }}
            transition={{
              duration: 6 + i,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{
              position: "absolute",

              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,

              width: Math.random() * 3 + 1,
              height: Math.random() * 3 + 1,

              borderRadius: "50%",

              background: "rgba(255,255,255,0.9)",

              boxShadow:
                "0 0 10px rgba(255,255,255,0.5)"
            }}
          />
        ))}

        {/* Center Glow */}
        <div
          style={{
            position: "absolute",

            top: "20%",
            left: "50%",

            transform: "translateX(-50%)",

            width: 500,
            height: 500,

            borderRadius: "50%",

            background:
              "radial-gradient(circle, rgba(255,255,255,0.04), transparent 70%)",

            filter: "blur(120px)"
          }}
        />
      </div>

      {/* =========================================
          MAIN CONTENT
      ========================================= */}

      <div
        style={{
          position: "relative",
          zIndex: 2
        }}
      >
        {/* TOP SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            padding: "34px 40px 10px"
          }}
        >
          <p
            style={{
              color: "#71717A",

              fontSize: "11px",

              letterSpacing: "1.8px",

              textTransform: "uppercase",

              marginBottom: "10px"
            }}
          >
            Workspace
          </p>

          <h1
            style={{
              margin: 0,

              fontSize: "42px",

              fontWeight: 750,

              letterSpacing: "-2px",

              marginBottom: "18px"
            }}
          >
            Welcome back
          </h1>

          <p
            style={{
              color: "#71717A",

              fontSize: "16px",

              lineHeight: 1.9,

              maxWidth: "720px"
            }}
          >
            Continue building projects, managing tasks,
            and collaborating with your team in beautifully
            connected workspaces.
          </p>
        </motion.div>

        {/* WORKSPACE SECTION */}
        <div
          style={{
            padding: "30px 40px 50px"
          }}
        >
          {/* Section Header */}
          <div
            style={{
              display: "flex",

              justifyContent: "space-between",

              alignItems: "center",

              marginBottom: "22px"
            }}
          >
            <div>
              <h2
                style={{
                  margin: 0,

                  fontSize: "18px",

                  fontWeight: 700,

                  letterSpacing: "-0.5px"
                }}
              >
                Your Workspaces
              </h2>

              <p
                style={{
                  marginTop: "6px",

                  color: "#71717A",

                  fontSize: "13px"
                }}
              >
                Open and continue where you left off.
              </p>
            </div>

            <div
              style={{
                padding: "10px 14px",

                borderRadius: "999px",

                background:
                  "rgba(255,255,255,0.03)",

                border:
                  "1px solid rgba(255,255,255,0.05)",

                color: "#D4D4D8",

                fontSize: "12px",

                fontWeight: 600
              }}
            >
              {workspaces.length} Active
            </div>
          </div>

          {/* Workspace Grid */}
          <div
            style={{
              display: "grid",

              gridTemplateColumns:
                "repeat(auto-fill, minmax(340px, 1fr))",

              gap: "20px"
            }}
          >
            {workspaces.map((workspace, index) => (
              <motion.div
                key={workspace.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.05
                }}
                whileHover={{
                  y: -4
                }}
                style={{
                  position: "relative",

                  overflow: "hidden",

                  borderRadius: "22px",

                  padding: "24px",

                  background:
                    "rgba(13,13,13,0.72)",

                  border:
                    "1px solid rgba(255,255,255,0.05)",

                  backdropFilter: "blur(14px)"
                }}
              >
                {/* Soft Glow */}
                <div
                  style={{
                    position: "absolute",

                    top: -40,
                    right: -40,

                    width: 120,
                    height: 120,

                    borderRadius: "50%",

                    background:
                      "rgba(255,255,255,0.03)",

                    filter: "blur(60px)"
                  }}
                />

                {/* Top */}
                <div
                  style={{
                    display: "flex",

                    justifyContent: "space-between",

                    alignItems: "flex-start",

                    marginBottom: "20px",

                    gap: "12px"
                  }}
                >
                  <div>
                    <p
                      style={{
                        color: "#71717A",

                        fontSize: "11px",

                        letterSpacing: "1.4px",

                        textTransform: "uppercase",

                        marginBottom: "10px"
                      }}
                    >
                      Active Workspace
                    </p>

                    <Link
                      to={`/w/${workspace.slug}/tasks`}
                      style={{
                        textDecoration: "none",

                        color: "#FFFFFF",

                        fontSize: "28px",

                        fontWeight: 700,

                        letterSpacing: "-1px",

                        lineHeight: 1
                      }}
                    >
                      {workspace.name}
                    </Link>
                  </div>

                  <div
                    style={{
                      padding: "8px 12px",

                      borderRadius: "999px",

                      background:
                        "rgba(255,255,255,0.04)",

                      color: "#D4D4D8",

                      fontSize: "11px",

                      fontWeight: 700,

                      letterSpacing: "0.8px",

                      flexShrink: 0
                    }}
                  >
                    {workspace.role}
                  </div>
                </div>

                {/* Divider */}
                <div
                  style={{
                    width: "100%",
                    height: 1,

                    background:
                      "rgba(255,255,255,0.06)",

                    marginBottom: "18px"
                  }}
                />

                {/* Bottom */}
                <div
                  style={{
                    display: "flex",

                    justifyContent: "space-between",

                    alignItems: "center"
                  }}
                >
                  <p
                    style={{
                      margin: 0,

                      color: "#71717A",

                      fontSize: "13px",

                      lineHeight: 1.7,

                      maxWidth: "220px"
                    }}
                  >
                    Continue collaborating with your team
                    in real-time.
                  </p>

                 <motion.div
  whileHover={{
    x: 4
  }}
>
  <Link
    to={`/w/${workspace.slug}/tasks`}
    style={{
      width: 42,
      height: 42,

      borderRadius: "50%",

      display: "flex",

      alignItems: "center",

      justifyContent: "center",

      background:
        "rgba(255,255,255,0.04)",

      border:
        "1px solid rgba(255,255,255,0.05)",

      color: "#FFFFFF",

      fontSize: "18px",

      fontWeight: 600,

      textDecoration: "none"
    }}
  >
    →
  </Link>
</motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
/* ─────────────────────────────────────────────
   LogoWordmark — icon + "NexusSync" text inline

   Usage (navbar):
     <LogoWordmark />
───────────────────────────────────────────── */
import { LogoMark } from "./LogoMark"
type LogoWordmarkProps = {
  size?: number
}

export function LogoWordmark({ size = 28 }: LogoWordmarkProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        textDecoration: "none",
      }}
    >
      <LogoMark size={size} />
      <span
        style={{
          fontSize: "14px",
          fontWeight: 700,
          letterSpacing: "-0.3px",
          color: "#E4E4E7",
          lineHeight: 1,
        }}
      >
        NexusSync
      </span>
    </div>
  )
}
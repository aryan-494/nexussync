/* ─────────────────────────────────────────────
   LogoMark — inline SVG, no image file needed.

   Usage:
     <LogoMark />              — default 32px
     <LogoMark size={24} />    — any size
     <LogoMark showDot={false} />  — hide green dot

   Replace every:
     <img src="/logo.png" ... />
   with:
     <LogoMark />
───────────────────────────────────────────── */

type LogoMarkProps = {
  size?: number
  showDot?: boolean
}

export function LogoMark({ size = 32, showDot = true }: LogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="NexusSync"
    >
      {/* rounded square bg */}
      <rect width="32" height="32" rx="8" fill="#FAFAFA" />

      {/* N mark — left bar */}
      <rect x="7" y="8" width="4" height="16" rx="1.5" fill="#0A0A0A" />

      {/* N mark — right bar */}
      <rect x="21" y="8" width="4" height="16" rx="1.5" fill="#0A0A0A" />

      {/* N mark — diagonal */}
      <line
        x1="7.5"
        y1="9"
        x2="24.5"
        y2="23"
        stroke="#0A0A0A"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* green sync dot */}
      {showDot && (
        <circle cx="26" cy="7" r="4" fill="#0A0A0A" />
      )}
      {showDot && (
        <circle cx="26" cy="7" r="3" fill="#22C55E" />
      )}
    </svg>
  )
}


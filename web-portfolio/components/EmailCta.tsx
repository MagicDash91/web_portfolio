"use client"

import { useState } from "react"

const EMAIL = "michwirja@gmail.com"

type Props = {
  label?: string
  /** false = only the fallbacks (Copy / Gmail / address), for pages with their own mailto button */
  primary?: boolean
  subject: string
  lang?: "en" | "id"
  size?: "md" | "lg"
  center?: boolean
}

// mailto: does nothing on machines without a default mail app (common on Windows
// with webmail), so the button is backed by a visible address, Copy, and Gmail.
export default function EmailCta({
  label = "Email Michael",
  primary = true,
  subject,
  lang = "en",
  size = "md",
  center = false,
}: Props) {
  const [copied, setCopied] = useState(false)
  const s = encodeURIComponent(subject)
  const t =
    lang === "id"
      ? { copy: "Salin email", copied: "Tersalin ✓", gmail: "Buka di Gmail", or: "atau email ke" }
      : { copy: "Copy email", copied: "Copied ✓", gmail: "Open in Gmail", or: "or email" }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.prompt(t.copy, EMAIL)
    }
  }

  const btn =
    size === "lg"
      ? "px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-colors"
      : "px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors"
  const ghost =
    "px-4 py-2 rounded-full border border-white/20 hover:border-white/40 text-white/90 text-sm font-medium transition-colors"

  return (
    <div className={center ? "flex flex-col items-center" : ""}>
      <div className={`flex flex-wrap gap-3 ${center ? "justify-center" : ""}`}>
        {primary && (
          <a href={`mailto:${EMAIL}?subject=${s}`} className={btn}>
            {label}
          </a>
        )}
        <button type="button" onClick={copy} className={ghost} aria-live="polite">
          {copied ? t.copied : t.copy}
        </button>
        <a
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${s}`}
          target="_blank"
          rel="noopener noreferrer"
          className={ghost}
        >
          {t.gmail}
        </a>
      </div>
      <p className="text-xs text-slate-500 mt-3">
        {t.or} <span className="text-slate-300 select-all">{EMAIL}</span>
      </p>
    </div>
  )
}

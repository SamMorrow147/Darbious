"use client"

import { useEffect, useState } from "react"
import { motion } from "motion/react"
import { Wordmark } from "@/components/wordmark"

export const introCss = ".intro-screen{display:none}html[data-intro=play] .intro-screen{display:block}"

export const introScript = `(function(){try{var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;var seen=sessionStorage.getItem("darbious-intro")==="1";var root=document.documentElement;var home=location.pathname==="/";if(home){try{sessionStorage.setItem("darbious-intro","1")}catch(e){}if(!reduce)root.setAttribute("data-logo","hero")}root.setAttribute("data-intro",(!reduce&&!seen&&!home)?"play":"done")}catch(e){document.documentElement.setAttribute("data-intro","done")}})();`

const ease = [0.65, 0, 0.35, 1] as const

/** Deckled bottom edge for each sheet. */
function Edge({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute inset-x-0 top-full h-10 w-full" aria-hidden>
      <path
        d="M0 0 L1440 0 L1440 20 C1320 46 1220 14 1080 30 C940 46 860 18 720 34 C580 50 500 16 360 30 C220 44 120 18 0 34 Z"
        fill={color}
      />
    </svg>
  )
}

const sheets = [
  { color: "#F5A9C8", delay: 0.18 },
  { color: "#ABB69A", delay: 0.09 },
  { color: "#233C2D", delay: 0 },
]

/** Three sheets of paper lift away to reveal the garden. */
export function Entrance() {
  const [hidden, setHidden] = useState(false)
  const [leaving, setLeaving] = useState(false)

  function finish() {
    document.body.style.overflow = ""
    try {
      sessionStorage.setItem("darbious-intro", "1")
    } catch {
      /* storage can be unavailable */
    }
    document.documentElement.setAttribute("data-intro", "done")
    setHidden(true)
  }

  useEffect(() => {
    if (document.documentElement.dataset.intro !== "play") return

    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const timer = window.setTimeout(() => setLeaving(true), 1900)
    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = previous
    }
  }, [])

  useEffect(() => {
    if (!leaving) return
    const done = window.setTimeout(finish, 1300)
    return () => window.clearTimeout(done)
  }, [leaving])


  if (hidden) return null

  return (
    <div className="intro-screen fixed inset-0 z-[80]">
      {sheets.map((sheet, i) => (
        <motion.div
          key={sheet.color}
          className="paper-shadow absolute inset-x-0 top-0 h-full"
          style={{ zIndex: i }}
          initial={false}
          animate={{ y: leaving ? "-115%" : "0%", rotate: leaving ? (i % 2 ? 2 : -2) : 0 }}
          transition={{ duration: 0.95, ease, delay: leaving ? sheet.delay : 0 }}
        >
          <div className="absolute inset-0" style={{ background: sheet.color }} />
          <Edge color={sheet.color} />
        </motion.div>
      ))}
      <motion.div
        className="absolute inset-0 z-10 flex items-center justify-center"
        initial={false}
        animate={{ y: leaving ? "-115%" : "0%" }}
        transition={{ duration: 0.95, ease }}
      >
        <div className="flex w-[min(74vw,420px)] flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 18, rotate: -4 }}
            animate={{ opacity: 1, y: 0, rotate: -2 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <Wordmark title="Darbious" className="h-auto w-full text-pink" />
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="eyebrow mt-6 text-sage"
          >
            Apothecary
          </motion.p>
        </div>
      </motion.div>
      <button
        type="button"
        onClick={() => setLeaving(true)}
        className="eyebrow absolute top-5 right-5 z-20 inline-flex min-h-11 items-center px-2 text-canvas"
      >
        Skip
      </button>
    </div>
  )
}

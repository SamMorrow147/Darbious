"use client"

import { motion } from "motion/react"
import { cn } from "@/lib/cn"

/** A little pink ticket pressed onto the card. */
export function SoldOutStamp({ className }: { className?: string }) {
  return (
    <motion.span
      className={cn("paper-shadow-sm motion-lift pointer-events-none inline-block -rotate-6", className)}
      initial={false}
      whileInView={{ scale: [1.25, 1] }}
      viewport={{ once: true, amount: 0.7 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="sold-out-stamp ticket">Sold out</span>
    </motion.span>
  )
}

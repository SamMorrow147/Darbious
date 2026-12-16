import Link from "next/link"
import { cn } from "@/lib/cn"

/** Two stacked paper cut-outs. The top sheet lifts when you reach for it. */
export function PaperButton({
  href,
  children,
  tone = "forest",
  className,
}: {
  href: string
  children: React.ReactNode
  tone?: "forest" | "canvas" | "pink"
  className?: string
}) {
  return (
    <Link href={href} className={cn("group relative inline-flex min-h-12 select-none", className)}>
      <span
        aria-hidden
        className={cn(
          "notched-sm absolute inset-0 translate-x-[5px] translate-y-[5px]",
          tone === "pink" ? "bg-forest" : "bg-pink",
        )}
      />
      <span className="paper-shadow-sm relative inline-flex transition-transform duration-300 ease-soft group-hover:-translate-x-0.5 group-hover:-translate-y-1 group-active:translate-x-[3px] group-active:translate-y-[3px]">
        <span
          className={cn(
            "notched-sm eyebrow inline-flex items-center gap-3 px-6 py-4",
            tone === "forest" && "bg-forest text-canvas",
            tone === "canvas" && "bg-paper text-ink",
            tone === "pink" && "bg-pink text-ink",
          )}
        >
          {children}
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-12" aria-hidden>
            <ellipse cx="6" cy="7" rx="2.3" ry="4.2" transform="rotate(-32 6 7)" fill={tone === "pink" ? "#233C2D" : "#F5A9C8"} />
            <ellipse cx="10" cy="7" rx="2.3" ry="4.2" transform="rotate(32 10 7)" fill={tone === "pink" ? "#233C2D" : "#F5A9C8"} />
          </svg>
        </span>
      </span>
    </Link>
  )
}

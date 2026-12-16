"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/cn"
import { Wordmark } from "@/components/wordmark"

const links = [
  { href: "/about", label: "About" },
  { href: "/store", label: "Store" },
] as const

function isActive(pathname: string, href: string) {
  if (href === "/store") return pathname.startsWith("/store")
  return pathname === href
}

export function SiteHeader() {
  const pathname = usePathname()
  const [openPath, setOpenPath] = useState<string | null>(null)
  const open = openPath === pathname
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)")
    const onChange = () => {
      if (media.matches) setOpenPath(null)
    }
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    if (!open) return
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenPath(null)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-[70] border-b border-canvas/15 bg-forest text-canvas">
      <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-5 sm:px-8 lg:px-14">
        <Link href="/" className="inline-flex items-center" aria-label="Darbious home">
          <span data-header-logo className="inline-flex">
            <Wordmark className="h-8 w-auto text-pink md:h-9" />
          </span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((link) => {
            const active = isActive(pathname, link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center border-b-2 text-[0.78rem] font-medium uppercase tracking-[0.22em]",
                  active ? "border-pink text-canvas" : "border-transparent text-canvas/75 hover:border-pink hover:text-canvas",
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>
        <button
          ref={buttonRef}
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center text-[0.78rem] font-medium uppercase tracking-[0.22em] text-canvas md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpenPath(open ? null : pathname)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-canvas/15 bg-forest px-5 py-2 md:hidden">
          <ul>
            {links.map((link) => {
              const active = isActive(pathname, link.href)
              return (
                <li key={link.href} className="border-b border-canvas/15 last:border-b-0">
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-12 items-center text-lg",
                      active ? "text-canvas" : "text-canvas/75",
                    )}
                  >
                    <span className={cn("border-b-2 pb-0.5", active ? "border-pink" : "border-transparent")}>
                      {link.label}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  )
}

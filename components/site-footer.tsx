import { Wordmark } from "@/components/wordmark"
import Link from "next/link"
import { ink } from "@/components/paper/ink"
import { PaperEdge } from "@/components/paper/scenery"

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/store", label: "Store" },
]

export function SiteFooter() {
  return (
    <footer className="relative z-10 mt-[clamp(28px,4.5vw,64px)] bg-forest-deep text-canvas">
      <div aria-hidden className="absolute inset-x-0 bottom-full h-[clamp(56px,8vw,120px)]">
        <PaperEdge color={ink.sage} variant={2} className="bottom-[34%]!" />
        <PaperEdge color={ink.botanical} variant={0} flip className="bottom-[12%]!" />
        <PaperEdge color={ink.forestDeep} variant={1} className="bottom-[-2px]!" />
      </div>
      <div className="mx-auto grid max-w-[1500px] gap-12 px-5 pt-14 pb-14 sm:px-8 lg:grid-cols-12 lg:px-14 lg:pt-16">
        <div className="lg:col-span-7">
          <Wordmark title="Darbious" className="h-16 w-auto text-pink md:h-20" />
          <p className="mt-8 font-display text-[clamp(2rem,4vw,3.4rem)] leading-none tracking-[-0.03em]">
            Darbious Apothecary
          </p>
          <p className="mt-4 text-lg text-sage">A little care goes a long way.</p>
        </div>
        <nav className="lg:col-span-5 lg:justify-self-end lg:self-end" aria-label="Footer">
          <ul className="flex flex-wrap gap-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="group paper-shadow-sm inline-block">
                  <span className="notched-sm eyebrow inline-flex min-h-11 items-center bg-botanical px-5 text-canvas transition-colors duration-300 group-hover:bg-pink group-hover:text-ink">
                    {link.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-dashed border-canvas/20 px-5 py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-8 lg:px-14">
        <p className="eyebrow text-sage">© 2026 Darbious Apothecary.</p>
      </div>
    </footer>
  )
}

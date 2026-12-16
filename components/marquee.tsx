const phrases = [
  "Make the everyday extraordinary",
  "A little nature",
  "A little nurture",
  "Good things grow with time",
  "A little care goes a long way",
  "Entirely Darbious",
]

function Leaf({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 16 16" className="mx-3 h-4 w-4" aria-hidden>
      <ellipse cx="6" cy="7" rx="2.3" ry="4.2" transform="rotate(-32 6 7)" fill={color} />
      <ellipse cx="10" cy="7" rx="2.3" ry="4.2" transform="rotate(32 10 7)" fill={color} />
    </svg>
  )
}

function Row({ leaf }: { leaf: string }) {
  return (
    <div className="flex shrink-0 items-center">
      {phrases.map((phrase) => (
        <span key={phrase} className="flex items-center">
          <span className="px-2 font-display text-[clamp(1.3rem,2.2vw,2rem)] leading-none tracking-[-0.02em] italic">
            {phrase}
          </span>
          <Leaf color={leaf} />
        </span>
      ))}
    </div>
  )
}

/** Two paper ribbons crossing the page. */
export function Marquee() {
  return (
    <div className="relative z-10 -my-10 overflow-x-clip py-12" aria-hidden>
      <div className="paper-shadow relative -mx-10 rotate-[1.6deg]">
        <div className="bg-sage py-3 text-forest">
          <div className="marquee-track-reverse flex w-max">
            <Row leaf="#233C2D" />
            <div className="marquee-duplicate flex">
              <Row leaf="#233C2D" />
            </div>
          </div>
        </div>
      </div>
      <div className="paper-shadow relative -mx-10 -mt-12 -rotate-[2.2deg]">
        <div className="bg-pink py-4 text-ink">
          <div className="marquee-track flex w-max">
            <Row leaf="#E68BB1" />
            <div className="marquee-duplicate flex">
              <Row leaf="#E68BB1" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

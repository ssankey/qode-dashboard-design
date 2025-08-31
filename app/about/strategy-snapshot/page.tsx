import type React from "react"
export const metadata = {
  title: "Strategy Snapshot • Qode",
}

type Section = {
  title: string
  items: string[]
  videoNote?: string
}

const SECTIONS: Section[] = [
  {
    title: "Qode All Weather (QAW)",
    items: ["Large Cap Alpha", "Highest Sharpe", "Uncorrelated Mix", "Downside Cushion"],
    videoNote: "Video Placeholder, from Fund Manager",
  },
  {
    title: "Qode Tactical Fund (QTF)",
    items: ["Persistent Trend", "Tactical Rebalance", "Regime Switch", "Hedge Overlay"],
    videoNote: "Video Placeholder, from Fund Manager",
  },
  {
    title: "Qode Growth Fund (QGF)",
    items: ["TBD", "TBD", "TBD", "TBD"],
    videoNote: "Video Placeholder, from Fund Manager",
  },
  {
    title: "Qode Future Horizons (QFH)",
    items: ["Quantamental", "Multi-bagger","Concentrated", "Uncharted"],    
    videoNote: "Video Placeholder, from Fund Manager",
  },
]

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-md border border-border bg-secondary px-4 py-6 text-center font-semibold text-primary">
      {children}
    </div>
  )
}

function StrategySection({ title, items, videoNote }: Section) {
  return (
    <section className="mb-8">
      {/* dark green title bar */}
      <div className="mb-4 rounded-sm bg-primary px-4 py-2">
        <h2 className="text-sm font-bold tracking-wide text-primary-foreground">{title}</h2>
      </div>

      {/* content: left grid of tiles + right video placeholder */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="md:col-span-2">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {items.map((label, i) => (
              <Pill key={`${title}-${i}`}>{label}</Pill>
            ))}
          </div>
        </div>

        <div
          role="region"
          aria-label={`${title} video`}
          className="min-h-40 rounded-md border border-border bg-card p-4 text-sm text-card-foreground"
        >
          {videoNote}
        </div>
      </div>
    </section>
  )
}

export default function StrategySnapshotPage() {
  return (
    <main className="space-y-6">
      <header className="mb-2">
        <h1 className="text-pretty text-xl font-bold text-foreground">Strategy Snapshot</h1>
        <p className="text-sm text-muted-foreground">
          A quick glance at Qode’s investment strategies and their core pillars.
        </p>
      </header>

      {SECTIONS.map((s) => (
        <StrategySection key={s.title} {...s} />
      ))}
    </main>
  )
}

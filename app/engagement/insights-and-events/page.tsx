export const metadata = {
  title: "Insights Archive • Qode",
}

function SectionBar({ title }: { title: string }) {
  return (
    <div className="mt-6 mb-3 rounded-sm bg-primary px-3 py-2 text-center">
      <h2 className="text-sm font-semibold tracking-wide text-primary-foreground">{title}</h2>
    </div>
  )
}

function ThumbCard({
  title,
  href = "#",
}: {
  title: string
  href?: string
}) {
  return (
    <a
      href={href}
      className="group flex w-full flex-col items-center rounded-sm border border-border bg-secondary p-3 hover:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
    >
      {/* Decorative placeholder thumbnail */}
      <img
        src="/archive-thumbnail.png"
        alt=""
        aria-hidden="true"
        className="mb-2 h-28 w-full rounded-sm border border-border bg-background object-cover"
      />
      <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground">{title}</span>
    </a>
  )
}

export default function InsightsArchivePage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-6">
      {/* Market Notes */}
      <SectionBar title="Market Notes" />
      <div className="rounded-sm border border-border bg-secondary p-4 leading-relaxed text-foreground">
        Market breadth has improved meaningfully, with nearly two‑thirds of Nifty 500 stocks trading above their 200‑day
        averages, signaling stronger underlying trends even as indices remain range‑bound. In such phases, systematic
        momentum strategies often have an edge — cutting laggards quickly while allowing winners to run. Qode Tactical
        Fund (QTF) is designed to capture this strength across sectors with disciplined rules.
      </div>

      {/* Newsletter Archive */}
      <SectionBar title="Newsletter Archive" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <ThumbCard title="July 2025" />
        <ThumbCard title="June 2025" />
        <ThumbCard title="May 2025" />
      </div>

      {/* Factsheet Archive */}
      <SectionBar title="Factsheet Archive" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <ThumbCard title="July 2025" />
        <ThumbCard title="June 2025" />
        <ThumbCard title="May 2025" />
      </div>

      {/* Past Recordings */}
      <SectionBar title="Past Recordings (Investor Calls / Webinars, etc.)" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <ThumbCard title="Recording 1" />
        <ThumbCard title="Recording 2" />
        <ThumbCard title="Recording 3" />
      </div>
    </main>
  )
}

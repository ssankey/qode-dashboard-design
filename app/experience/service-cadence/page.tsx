import type React from "react"

export const metadata = {
  title: "Reports & Reviews • Qode",
}

function LeftTile({ title }: { title: string }) {
  return (
    <div
      className="rounded border px-4 py-6 text-center"
      style={{
        borderColor: "var(--stroke, #0f3b2f)",
        backgroundColor: "var(--beige, #f4f0e0)",
      }}
    >
      <p className="font-semibold" style={{ color: "var(--logo-green)" }}>
        {title}
      </p>
    </div>
  )
}

function Row({
  tile,
  children,
}: {
  tile: string
  children: React.ReactNode
}) {
  return (
    <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-[260px,1fr] md:gap-8">
      <div className="sticky top-4">
        <LeftTile title={tile} />
      </div>
      <div className="space-y-2 leading-relaxed">{children}</div>
    </div>
  )
}

export default function ReportsReviewsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-8 p-4 md:p-6">
      <h1 className="text-balance text-2xl font-semibold" style={{ color: "var(--logo-green)" }}>
        Reports & Reviews
      </h1>

      <section className="space-y-12">
        <Row tile="Monthly Report">
          <p>
            <strong>Delivered via Email:</strong> Sent directly to your registered email ID.
          </p>
          <p>
            <strong>Content:</strong> Performance summary across all four Qode strategies (QAW, QTF, QGF, QFH).
          </p>
          <p>
            <strong>Timeline:</strong> Shared within the first 15 days of the following month.
          </p>
          <p>
            <strong>Purpose:</strong> Keeps you updated on performance consistently, without waiting for quarterly or
            annual reviews.
          </p>
        </Row>

        <Row tile="Quarterly Report">
          <p>
            <strong>Mandated by SEBI:</strong> Shared within 15 days of quarter‑end.
          </p>
          <p>
            <strong>Content:</strong> Portfolio holdings, transactions, performance vs. benchmark, and regulatory
            disclosures.
          </p>
          <p>
            <strong>Purpose:</strong> Ensures full transparency and keeps you aligned with your portfolio on a
            regulatory‑mandated frequency.
          </p>
        </Row>

        <Row tile="Annual Review">
          <p>
            <strong>Format:</strong> One‑on‑one review session with your Fund Manager and Investor Relations team.
          </p>
          <div>
            <strong>Content:</strong>
            <ul className="ml-5 list-disc space-y-1">
              <li>Annual performance across strategies.</li>
              <li>Risk‑return attribution and portfolio positioning.</li>
              <li>Forward outlook and any strategic adjustments.</li>
            </ul>
          </div>
          <p>
            <strong>Timeline:</strong> Conducted once every year.
          </p>
          <p>
            <strong>Purpose:</strong> Aligns long‑term goals, reviews progress, and sets expectations for the year ahead.
          </p>
        </Row>

        <Row tile="Response SLA">
          <p>
            <strong>Standard Queries (email/WhatsApp):</strong> Response within 1 business day.
          </p>
          <p>
            <strong>Operational Requests (top‑up, withdrawal, KYC):</strong> Acknowledged next day, executed as per
            regulatory timelines.
          </p>
          <p>
            <strong>Escalations:</strong> Routed within 24 hours to Compliance if not resolved.
          </p>
        </Row>
      </section>
    </main>
  )
}
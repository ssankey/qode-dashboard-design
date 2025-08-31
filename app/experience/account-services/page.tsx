import type React from "react"

function Bar({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="w-full rounded-sm px-4 py-2 text-sm font-semibold text-white"
      style={{ backgroundColor: "var(--logo-green)" }}
      aria-live="polite"
    >
      <div className="text-center">{children}</div>
    </div>
  )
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

function ActionRow({
  tile,
  children,
}: {
  tile: string
  children: React.ReactNode
}) {
  return (
    <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-[260px,1fr] md:gap-8">
      <LeftTile title={tile} />
      <div className="space-y-2 leading-relaxed">{children}</div>
    </div>
  )
}

export default function InvestmentActionsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-8 p-4 md:p-6">
      <h1 className="text-balance text-2xl font-semibold" style={{ color: "var(--logo-green)" }}>
        Investment Actions
      </h1>

      <ActionRow tile={"Add Funds /\nCreate SIP"}>
        <p>Add to your investment anytime with a top-up.</p>
        <p>
          Set up a <span className="font-semibold">Systematic Investment Plan (SIP)</span> for disciplined, periodic
          investing.
        </p>
        <p>
          <span className="font-semibold">Timeline:</span> Executed once funds reflect in the PMS bank account (T+1).
        </p>
        <div className="mt-2">
          <a
            href="#"
            className="inline-block rounded border px-4 py-2 text-sm font-medium"
            style={{
              borderColor: "var(--logo-green)",
              color: "var(--logo-green)",
              backgroundColor: "var(--beige, #f4f0e0)",
            }}
            aria-label="Add Funds via Cashfree"
          >
            Add Funds via Cashfree
          </a>
        </div>
      </ActionRow>

      <div className="h-px w-full" style={{ backgroundColor: "var(--stroke, #0f3b2f)" }} aria-hidden="true" />

      <ActionRow tile={"Switch Strategy /\nReallocation"}>
        <p>Move investments between Qode strategies to better align with your goals.</p>
        <p>Changes typically executed during the next rebalancing window.</p>
        <p>
          <span className="font-semibold">Timeline:</span> As per rebalancing schedule.
        </p>
        <div className="mt-2">
          <a
            href="#"
            className="inline-block rounded border px-4 py-2 text-sm font-medium"
            style={{
              borderColor: "var(--logo-green)",
              color: "var(--logo-green)",
              backgroundColor: "var(--beige, #f4f0e0)",
            }}
            aria-label="Request Switch or Reallocation"
          >
            Request Switch/Reallocation
          </a>
        </div>
      </ActionRow>

      <div className="h-px w-full" style={{ backgroundColor: "var(--stroke, #0f3b2f)" }} aria-hidden="true" />

      <ActionRow tile={"Withdrawal /\nRedemption"}>
        <p>Submit a withdrawal request at your convenience.</p>
        <p>Proceeds are credited directly to your registered bank account.</p>
        <p>
          <span className="font-semibold">Timeline:</span> Standard T+10 days as per PMS guidelines.
        </p>
        <div className="mt-2">
          <a
            href="#"
            className="inline-block rounded border px-4 py-2 text-sm font-medium"
            style={{
              borderColor: "var(--logo-green)",
              color: "var(--logo-green)",
              backgroundColor: "var(--beige, #f4f0e0)",
            }}
            aria-label="Submit Withdrawal Request"
          >
            Submit Withdrawal Request
          </a>
        </div>
      </ActionRow>

      <div className="pt-4">
        <Bar>For any action-specific queries, your IR team is happy to help.</Bar>
      </div>
    </main>
  )
}

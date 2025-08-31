import type React from "react"

export const metadata = {
  title: "Refer an Investor • Qode",
}

function CTA({
  children,
  href = "#",
  ariaLabel = "Refer an Investor",
}: {
  children: React.ReactNode
  href?: string
  ariaLabel?: string
}) {
  return (
    <div className="flex justify-center">
      <a
        href={href}
        aria-label={ariaLabel}
        className="inline-flex min-w-64 items-center justify-center rounded-md border px-8 py-6 text-center text-base font-semibold"
        style={{
          borderColor: "var(--stroke, #0f3b2f)",
          backgroundColor: "var(--beige, #f4f0e0)",
          color: "var(--logo-green)",
        }}
      >
        {children}
      </a>
    </div>
  )
}

export default function ReferAnInvestorPage() {
  return (
    <main className="mx-auto w-full max-w-4xl space-y-6 p-4 md:p-6">
      <header className="space-y-2">
        <h1 className="text-pretty text-xl font-bold" style={{ color: "var(--logo-green)" }}>
          Refer an Investor
        </h1>
        <p className="text-sm text-muted-foreground">
          Share the Qode experience. Earn rewards for helping us grow together. At Qode, we value the trust you place in
          us. If you know someone who would benefit from disciplined, evidence‑based investing, you can refer them to us
          and earn rewards once their investment begins.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="sr-only">Program Details</h2>
        <ul className="space-y-2 text-sm leading-relaxed">
          <li>
            <strong>Reward:</strong> ₹15,000 for every ₹50 lakh of fresh investments referred.
          </li>
          <li>
            <strong>Example:</strong> Referral of ₹1 Cr = ₹30,000 reward.
          </li>
          <li>
            <strong>Eligibility:</strong> Reward applicable once the referred investor’s funds are deployed.
          </li>
          <li>
            <strong>Payout Timeline:</strong> Processed within <strong>30 days</strong> of investment confirmation.
          </li>
          <li>
            <strong>Tax:</strong> Subject to TDS as per applicable law.
          </li>
        </ul>
      </section>

      <div className="pt-2">
        <CTA>Refer an Investor</CTA>
        {/* <p className="mt-2 text-center text-xs text-muted-foreground">
          Button can link to a referral form or IR contact.
        </p> */}
      </div>
    </main>
  )
}

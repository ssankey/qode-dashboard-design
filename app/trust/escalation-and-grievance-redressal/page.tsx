export default function EscalationProcessPage() {
  return (
    <main className="p-6 md:p-10 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-semibold text-foreground text-pretty">Escalation Framework</h1>
        <p className="text-sm md:text-base text-muted-foreground max-w-3xl">
          We take every investor query seriously. If something isn’t resolved quickly by our Investor Relations team,
          this structured framework ensures clarity and accountability.
        </p>
      </header>

      <section className="space-y-3 border border-border rounded-md p-5 ">
        <h2 className="text-lg md:text-xl font-semibold">Level 1 — Investor Relations (IR)</h2>
        <p>
          <span className="font-semibold">Role:</span> Your first point of contact for all queries — from portfolio
          updates to operational requests.
        </p>
        <p>
          <span className="font-semibold">Response SLA:</span> Within 1 business day.
        </p>
        <p>
          <span className="font-semibold">Contact:</span> investor.relations@qodeinvest.com · WhatsApp IR Desk
        </p>
      </section>

      <section className="space-y-3 border border-border rounded-md p-5 ">
        <h2 className="text-lg md:text-xl font-semibold">Level 2 — Compliance Officer</h2>
        <p>
          <span className="font-semibold">Role:</span> If an issue isn’t resolved by IR, it’s escalated to the
          Compliance Officer for review and redressal.
        </p>
        <p>
          <span className="font-semibold">Scope:</span> Regulatory matters, delayed responses, or unresolved service
          issues.
        </p>
        <p>
          <span className="font-semibold">Escalation Timeline:</span> Within 24 hours of non‑resolution at Level 1.
        </p>
        <p>
          <span className="font-semibold">Contact:</span> compliance@qodeinvest.com
        </p>
      </section>

      <section className="space-y-3 border border-border rounded-md p-5 ">
        <h2 className="text-lg md:text-xl font-semibold">Level 3 — Principal Officer</h2>
        <p>
          <span className="font-semibold">Role:</span> Final level of escalation, handled directly by the Principal
          Officer.
        </p>
        <p>
          <span className="font-semibold">Scope:</span> Persistent grievances or concerns requiring senior oversight.
        </p>
        <p>
          <span className="font-semibold">Escalation Timeline:</span> If unresolved at Compliance level within
          prescribed timeframes.
        </p>
        <p>
          <span className="font-semibold">Contact:</span> karan.salecha@qodeinvest.com
        </p>
      </section>

      <section className="space-y-2">
        <h3 className="text-base md:text-lg font-semibold">Investor Protection</h3>
        <p className="text-sm md:text-base text-muted-foreground">
          All complaints and resolutions are documented and reviewed periodically.
        </p>
      </section>
    </main>
  )
}

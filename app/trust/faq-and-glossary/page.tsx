type QA = { q: string; a: string }
type Section = { title: string; items: QA[] }

const sections: Section[] = [
  {
    title: "Top-ups",
    items: [
      {
        q: "Q1. How do I add more funds to my account?",
        a: "You can top‑up anytime via Cashfree. Execution happens once funds reflect (T+1).",
      },
      {
        q: "Q2. Can I set up a SIP?",
        a: "Yes, we offer a Systematic Investment Plan option where fixed amounts are invested at set intervals.",
      },
    ],
  },
  {
    title: "Withdrawals",
    items: [
      {
        q: "Q3. How do I withdraw money from my PMS account?",
        a: "Submit a withdrawal request through our portal. Proceeds are credited to your bank account, typically within T+10 days.",
      },
      {
        q: "Q4. Is there any lock‑in period for withdrawals?",
        a: "No lock‑in. Withdrawals are processed as per SEBI PMS guidelines. Partial withdrawals must maintain required minimums.",
      },
    ],
  },
  {
    title: "Fees",
    items: [
      {
        q: "Q5. How are fees charged?",
        a: "Management fees are billed quarterly. Performance fees apply annually on the High Watermark principle.",
      },
      {
        q: "Q6. Do fees include GST?",
        a: "Yes, all fees are subject to GST at prevailing rates.",
      },
    ],
  },
  {
    title: "Taxes",
    items: [
      {
        q: "Q7. Will Qode deduct taxes from my account?",
        a: "Qode does not deduct capital gains tax. Investors are responsible for filing taxes; we provide tax packs annually.",
      },
      {
        q: "Q8. What about TDS on referral rewards or other payments?",
        a: "Yes, referral rewards are subject to TDS as per law. Investment returns are not.",
      },
    ],
  },
  {
    title: "Portal Access",
    items: [
      {
        q: "Q9. How do I log in to see my portfolio?",
        a: "Log in via WealthSpectrum using the credentials shared at onboarding.",
      },
      {
        q: "Q10. What if I forget my login password?",
        a: "Use the “Forgot Password” option on WealthSpectrum or contact our IR team for assistance.",
      },
    ],
  },
  {
    title: "Risk & Operations",
    items: [
      {
        q: "Q11. Can my portfolio lose value?",
        a: "All investments carry risk, though Qode’s strategies use discipline, diversification, and hedging to manage downside.",
      },
      {
        q: "Q12. How do you manage risk in extreme markets?",
        a: "We follow defined risk controls — hedging policy, drawdown protocols, liquidity rules, and concentration discipline.",
      },
      {
        q: "Q13. Who holds custody of my assets?",
        a: "Assets are held in your demat account with SEBI‑registered custodians. Qode manages investments via POA only.",
      },
      {
        q: "Q14. What happens if Qode’s systems go down?",
        a: "We follow Business Continuity & Disaster Recovery (BCP/DR) protocols to ensure uninterrupted operations and client access.",
      },
      {
        q: "Q15. Can I switch between Qode strategies?",
        a: "Yes, you can request reallocation between strategies. Execution typically happens at the next rebalance window.",
      },
    ],
  },
]

const glossary: { term: string; def: string }[] = [
  {
    term: "XIRR",
    def: "Extended Internal Rate of Return that accounts for cash flows at different times.",
  },
  {
    term: "HWM (High Watermark)",
    def: "The highest NAV reached; ensures performance fees are charged only on gains above that level.",
  },
  { term: "Benchmark", def: "A reference index used to measure portfolio performance." },
  {
    term: "Drawdown",
    def: "The peak‑to‑trough decline in portfolio value, usually expressed as a percentage.",
  },
  {
    term: "SEBI",
    def: "The Securities and Exchange Board of India — the regulator for securities markets.",
  },
]

export default function FAQsGlossaryPage() {
  return (
    <main className="p-6 md:p-10 space-y-10">
      <header className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-semibold text-foreground">FAQs & Glossary</h1>
        <p className="text-sm md:text-base text-muted-foreground max-w-3xl">
          Answers to common questions and definitions of terms used in our updates and reports.
        </p>
      </header>

      {sections.map((section) => (
        <section key={section.title} className="space-y-4">
          <h2 className="text-lg md:text-xl font-semibold">{section.title}</h2>
          <dl className="space-y-4">
            {section.items.map((item, i) => (
              <div key={i} className="rounded-md border border-border  p-4">
                <dt className="font-medium">{item.q}</dt>
                <dd className="mt-1 text-sm md:text-base text-muted-foreground">{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}

      <section className="space-y-4">
        <h2 className="text-lg md:text-xl font-semibold">Glossary</h2>
        <dl className="grid md:grid-cols-2 gap-4">
          {glossary.map((g) => (
            <div key={g.term} className="rounded-md border border-border  p-4">
              <dt className="font-medium">{g.term}</dt>
              <dd className="mt-1 text-sm md:text-base text-muted-foreground">{g.def}</dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  )
}

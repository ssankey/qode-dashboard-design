import { PdfDialog } from "@/components/pdf-dialog";
import Link from "next/link"

const dialogByTitle: Record<string, { title: string; pdfSrc?: string; imageSrc?: string }> = {
  "Hedging Policy": {
    title: "Qode Hedging Policy",
    pdfSrc: "/policies/hedging-policy.pdf",
    // imageSrc: "/docs/hedging-policy.png",
  },
  "Liquidity Rules": {
    title: "Liquidity Rules",
    pdfSrc: "/policies/liquidity-rules.pdf",
    // imageSrc: "/liquidity-rules-policy-preview.png",
  },
  "Rebalance Policy": {
    title: "Rebalance Policy",
    pdfSrc: "/policies/rebalance-policy.pdf",
    // imageSrc: "/rebalance-policy-preview.png",
  },
  "Concentration Limits": {
    title: "Concentration Limits",
    pdfSrc: "/policies/concentration-limits.pdf",
    // imageSrc: "/concentration-limits-policy-preview.png",
  },
}

type Policy = { title: string; description: string; href: string }

const policies: Policy[] = [
  {
    title: "Hedging Policy",
    description:
      "We use derivatives prudently to manage downside risk, not to speculate. Put options and futures are used when appropriate.",
    href: "#",
  },
  {
    title: "Liquidity Rules",
    description: "We follow a defined liquidity policy to ensure capital is available for hedging and client needs.",
    href: "#",
  },
  {
    title: "Rebalance Policy",
    description: "All portfolios are rebalanced monthly, realigning holdings to strategy weights to control drift.",
    href: "#",
  },
  {
    title: "Concentration Limits",
    description: "We impose no sector caps; portfolios are built bottom‑up, with structural gold allocations.",
    href: "#",
  },
]

export default function PoliciesPage() {
  return (
    <main className="p-6 md:p-10 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-semibold text-foreground text-balance">Policies</h1>
        <p className="text-sm md:text-base text-muted-foreground max-w-3xl">
          Key operating policies that guide portfolio construction and risk management.
        </p>
      </header>

      <ul className="divide-y divide-border rounded-md border border-border">
        {policies.map((p) => {
          const dlg = dialogByTitle[p.title]
          return (
            <li key={p.title} className="p-5 md:p-6">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                <div className="space-y-1">
                  <h2 className="text-lg font-semibold">{p.title}</h2>
                  <p className="text-sm md:text-base text-muted-foreground max-w-3xl">{p.description}</p>
                </div>

                {dlg ? (
                  <PdfDialog
                    title={dlg.title}
                    pdfSrc={dlg.pdfSrc}
                    // imageSrc={dlg.imageSrc}
                    trigger={
                      <button
                        type="button"
                        className="self-start md:self-center cursor-pointer text-primary underline underline-offset-4 hover:no-underline"
                        aria-label={`Open ${p.title}`}
                      >
                        Link
                      </button>
                    }
                  />
                ) : (
                  <Link
                    href={p.href}
                    className="self-start md:self-center cursor-pointer text-primary underline underline-offset-4 hover:no-underline"
                    aria-label={`${p.title} policy link`}
                  >
                    Link
                  </Link>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </main>
  )
}

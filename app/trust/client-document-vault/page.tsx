import Link from "next/link"

type Doc = {
  title: string
  description: string
  href: string
}

const docs: Doc[] = [
  {
    title: "Signed PMS Agreement",
    description: "Your official agreement with Qode, executed at onboarding.",
    href: "#",
  },
  {
    title: "Nomination",
    description: "Records of your nominated beneficiary for the PMS account.",
    href: "#",
  },
  {
    title: "Bank / Demat Confirmation",
    description: "Verification of linked bank and demat accounts.",
    href: "#",
  },
  {
    title: "Power of Attorney (POA)",
    description: "Authorized POA document enabling Qode to manage investments on your behalf.",
    href: "#",
  },
]

export default function AccountDocumentsPage() {
  return (
    <main className="p-4 md:p-6">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold text-balance">Account Documents</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Access important documents related to your Qode PMS account.
        </p>
      </header>

      <section aria-labelledby="docs-list" className="rounded-md border bg-card">
        <h2 id="docs-list" className="sr-only">
          Document list
        </h2>

        <ul className="divide-y">
          {docs.map((d) => (
            <li key={d.title} className="p-4">
              <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
                <div className="max-w-3xl">
                  <h3 className="font-semibold">{d.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{d.description}</p>
                </div>

                <Link
                  href={d.href}
                  className="text-sm font-medium text-primary underline underline-offset-4"
                  aria-label={`${d.title} - click to view`}
                >
                  [click here]
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

"use client"
import type React from "react"
import { useState } from "react"
import { Users, Mail, Calendar, MessageCircle, Phone, User, TrendingUp, HelpCircle, X } from "lucide-react"

function Modal({ isOpen, onClose, title, children }: {
  isOpen: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
}) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-card rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-muted rounded-md"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="p-4">
          {children}
        </div>
      </div>
    </div>
  )
}

function Banner() {
  return (
    <div className="mb-6 rounded-sm bg-primary px-4 py-2 text-center text-sm font-semibold text-primary-foreground flex items-center justify-center gap-2">
      <Users className="h-4 w-4" />
      We believe investing is a partnership. Here are the people and channels dedicated to supporting you.
    </div>
  )
}

function Section({
  title,
  children,
  icon,
}: {
  title: string
  children: React.ReactNode
  icon?: React.ReactNode
}) {
  return (
    <section aria-labelledby={title.replace(/\s+/g, "-").toLowerCase()}>
      <h2
        id={title.replace(/\s+/g, "-").toLowerCase()}
        className="mb-2 border-b border-border pb-1 text-base font-bold text-foreground flex items-center gap-2"
      >
        {icon}
        {title}
      </h2>
      <div className="text-sm leading-relaxed text-card-foreground">{children}</div>
    </section>
  )
}

function ActionBox({
  children,
  href,
  ariaLabel,
  icon,
  onClick,
}: {
  children: React.ReactNode
  href?: string
  ariaLabel?: string
  icon?: React.ReactNode
  onClick?: () => void
}) {
  const Comp = href ? "a" : onClick ? "button" : "div"
  const props = href ? { href } : onClick ? { onClick, type: "button" as const } : {}
  
  return (
    <Comp
      {...props}
      aria-label={ariaLabel}
      className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md border border-border bg-secondary px-4 py-4 text-center font-semibold text-primary hover:bg-accent md:w-auto cursor-pointer"
    >
      {icon}
      {children}
    </Comp>
  )
}

// export const metadata = {
//   title: "Your Team at Qode • Qode",
// }

export default function YourTeamAtQodePage() {
  const [isStrategyModalOpen, setIsStrategyModalOpen] = useState(false)
  const [isDiscussionModalOpen, setIsDiscussionModalOpen] = useState(false)

  return (
    <main className="space-y-6">
      <header className="mb-2">
        <h1 className="text-pretty text-xl font-bold text-foreground flex items-center gap-2">
          <Users className="h-6 w-6 text-primary" />
          Your Team at Qode
        </h1>
        <p className="text-sm text-muted-foreground">
          Reach the right person quickly, and choose the channel that suits your query.
        </p>
      </header>

      <Banner />

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {/* Fund Manager */}
        <div>
          <Section title="Fund Manager" icon={<TrendingUp className="h-5 w-5 text-primary" />}>
            <p className="mb-2">
              <strong>Role:</strong> Oversees your portfolio strategy and ensures alignment with Qode's philosophy.
            </p>
            <p>
              <strong>When to Contact:</strong> Strategy‑specific queries, high‑level portfolio discussions, or during
              quarterly/annual reviews.
            </p>
            <ActionBox 
              ariaLabel="Ask a question on strategy"
              icon={<HelpCircle className="h-4 w-4" />}
              onClick={() => setIsStrategyModalOpen(true)}
            >
              Ask a Question on Strategy
              <span className="sr-only"> — Opens a short form</span>
            </ActionBox>
          </Section>
        </div>

        {/* Investor Relations */}
        <div>
          <Section title="Investor Relations" icon={<User className="h-5 w-5 text-primary" />}>
            <p className="mb-2">
              <strong>Role:</strong> Your regular point of contact. Shares monthly updates, schedules review calls, and
              addresses queries. Also helps with operations: onboarding, top‑ups, withdrawals, portal access.
            </p>
            <p className="mb-0">
              <strong>When to Contact:</strong> For reports, account queries, or operational clarifications.
            </p>
            <ActionBox
              href="mailto:investor.relations@qodeinvest.com?subject=IR%20Support%20Request"
              ariaLabel="Contact IR team via email"
              icon={<Mail className="h-4 w-4" />}
            >
              Contact IR Team
            </ActionBox>
            <p className="mt-1 text-xs text-muted-foreground">
              We will get back to you promptly.
            </p>
          </Section>
        </div>

        {/* Book a Call */}
        <div>
          <Section title="Book A Call" icon={<Calendar className="h-5 w-5 text-primary" />}>
            <p className="mb-2">
              <strong>Purpose:</strong> Quick, hassle‑free scheduling of calls with your IR team.
            </p>
            <ActionBox 
              href="https://crm.zoho.in/bookings/30minutesmeeting?rid=5ec313c47c4d600297f76c4db5ed16b9ec7023047ad9adae51cf7233a95aed39b78a114a405bd5ecb516bbd5c82eb973gid34d89af86b644a5bbc06e671dae756f5663840a52f688352fdf9715c33a97bcd"
              ariaLabel="Book a call via calendar"
              icon={<Calendar className="h-4 w-4" />}
            >
              Book a Call
            </ActionBox>
            <p className="mt-1 text-xs text-muted-foreground"></p>

            <ActionBox 
              ariaLabel="Open discussion topic short form"
              icon={<MessageCircle className="h-4 w-4" />}
              onClick={() => setIsDiscussionModalOpen(true)}
            >
              What Would You Like to Discuss?
            </ActionBox>
          </Section>
        </div>

        {/* WhatsApp / Email */}
        <div>
          <Section title="WhatsApp/Email" icon={<MessageCircle className="h-5 w-5 text-primary" />}>
            <p className="mb-2 flex flex-col gap-1">
              <span className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <strong>WhatsApp (IR Desk):</strong> +91‑XXXX‑XXXXXX
              </span>
              <span className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <strong>Email:</strong>{" "}
                <a
                  href="mailto:investor.relations@qodeinvest.com"
                  className="underline decoration-dotted underline-offset-4"
                >
                  investor.relations@qodeinvest.com
                </a>
              </span>
            </p>
            <p className="mb-2">
              <strong>Purpose:</strong> Instant, informal, and quick communication.
            </p>
          </Section>
        </div>
      </div>

      {/* Strategy Question Modal */}
      <Modal 
        isOpen={isStrategyModalOpen} 
        onClose={() => setIsStrategyModalOpen(false)}
        title="Ask a Strategy Question"
      >
        <form className="space-y-4">
          <div>
            <label htmlFor="strategy-question" className="block text-sm font-medium text-foreground mb-2">
              Your Question
            </label>
            <textarea
              id="strategy-question"
              rows={4}
              className="w-full p-3 border border-border rounded-md bg-background text-foreground resize-none focus:ring-2 focus:ring-primary focus:border-primary"
              placeholder="Please describe your strategy-related question or concern..."
            />
          </div>
          <div className="flex gap-3 justify-end">
            <button
              type="button"
              onClick={() => setIsStrategyModalOpen(false)}
              className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-md hover:opacity-90"
            >
              Submit Question
            </button>
          </div>
        </form>
      </Modal>

      {/* Discussion Topic Modal */}
      <Modal 
        isOpen={isDiscussionModalOpen} 
        onClose={() => setIsDiscussionModalOpen(false)}
        title="What Would You Like to Discuss?"
      >
        <form className="space-y-4">
          <div>
            <label htmlFor="discussion-topic" className="block text-sm font-medium text-foreground mb-2">
              Discussion Topic
            </label>
            <textarea
              id="discussion-topic"
              rows={4}
              className="w-full p-3 border border-border rounded-md bg-background text-foreground resize-none focus:ring-2 focus:ring-primary focus:border-primary"
              placeholder="Please describe what you'd like to discuss during the call..."
            />
          </div>
          <div className="flex gap-3 justify-end">
            <button
              type="button"
              onClick={() => setIsDiscussionModalOpen(false)}
              className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-md hover:opacity-90"
            >
              Submit Topic
            </button>
          </div>
        </form>
      </Modal>
    </main>
  )
}
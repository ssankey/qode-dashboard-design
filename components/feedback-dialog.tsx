"use client"

import * as React from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"

type FeedbackDialogProps = {
  triggerLabel?: string
}

export function FeedbackDialog({ triggerLabel = "Open Feedback Form" }: FeedbackDialogProps) {
  const [open, setOpen] = React.useState(false)
  const { toast } = useToast()

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    // NOTE: In a real app, send to API. Here we just show a toast and close.
    toast({
      title: "Thank you!",
      description: "Your feedback has been recorded.",
    })
    setOpen(false)
    e.currentTarget.reset()
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="h-14 w-full max-w-md border-2 border-border bg-secondary text-foreground">
          {triggerLabel}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">Share Your Feedback</DialogTitle>
        </DialogHeader>

        <form className="space-y-4" onSubmit={onSubmit}>
          <div className="grid gap-2">
            <Label htmlFor="nps">How likely are you to recommend Qode? (1-5)</Label>
            <RadioGroup id="nps" name="nps" className="flex gap-4" required>
              {[1, 2, 3, 4, 5].map((n) => (
                <div key={n} className="flex items-center gap-2">
                  <RadioGroupItem value={String(n)} id={`nps-${n}`} />
                  <Label htmlFor={`nps-${n}`}>{n}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="satisfaction">Overall satisfaction with Qode? (1-5)</Label>
            <RadioGroup id="satisfaction" name="satisfaction" className="flex gap-4" required>
              {[1, 2, 3, 4, 5].map((n) => (
                <div key={n} className="flex items-center gap-2">
                  <RadioGroupItem value={String(n)} id={`sat-${n}`} />
                  <Label htmlFor={`sat-${n}`}>{n}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="clarity">Clarity/usefulness of portfolio updates & review calls? (1-5)</Label>
            <RadioGroup id="clarity" name="clarity" className="flex gap-4" required>
              {[1, 2, 3, 4, 5].map((n) => (
                <div key={n} className="flex items-center gap-2">
                  <RadioGroupItem value={String(n)} id={`clar-${n}`} />
                  <Label htmlFor={`clar-${n}`}>{n}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="ease">Ease of key processes (onboarding, top-ups, withdrawals)? (1-5)</Label>
            <RadioGroup id="ease" name="ease" className="flex gap-4" required>
              {[1, 2, 3, 4, 5].map((n) => (
                <div key={n} className="flex items-center gap-2">
                  <RadioGroupItem value={String(n)} id={`ease-${n}`} />
                  <Label htmlFor={`ease-${n}`}>{n}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="improve">One thing we could do to improve your experience</Label>
            <Textarea id="improve" name="improve" rows={4} placeholder="Your suggestions..." className="resize-y" />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="email">Your email (optional)</Label>
            <Input id="email" name="email" type="email" placeholder="you@example.com" />
          </div>

          <DialogFooter>
            <Button type="submit" className="bg-primary text-primary-foreground hover:opacity-90">
              Submit Feedback
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

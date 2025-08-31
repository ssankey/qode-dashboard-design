"use client"

import * as React from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { useToast } from "@/hooks/use-toast"

type Props = { triggerLabel?: string }

export function TestimonialDialog({ triggerLabel = "Open Testimonial Form" }: Props) {
  const [open, setOpen] = React.useState(false)
  const { toast } = useToast()

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    toast({
      title: "Thank you!",
      description: "Your testimonial has been received.",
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
          <DialogTitle className="text-lg font-semibold">Share Your Qode Experience</DialogTitle>
        </DialogHeader>
        <form className="space-y-4" onSubmit={onSubmit}>
          <div className="grid gap-2">
            <Label htmlFor="name">Name (optional)</Label>
            <Input id="name" name="name" placeholder="Your name" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="story">Your story</Label>
            <Textarea id="story" name="story" rows={5} placeholder="Tell us about your journey with Qode..." required />
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="consent" name="consent" />
            <Label htmlFor="consent" className="text-sm">
              I consent to Qode using my testimonial (anonymized if needed) in website, decks, and newsletters.
            </Label>
          </div>
          <DialogFooter>
            <Button type="submit" className="bg-primary text-primary-foreground hover:opacity-90">
              Submit Testimonial
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

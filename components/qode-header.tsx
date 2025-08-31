"use client"

import { useTransition } from "react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ChevronDown } from "lucide-react"

export default function QodeHeader() {
  const [isPending, startTransition] = useTransition()

  async function logout() {
    startTransition(async () => {
      await fetch("/api/logout", { method: "POST" })
      window.location.href = "/login"
    })
  }

  return (
    <header className="w-full border-b bg-secondary px-6 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-serif text-3xl font-bold text-primary leading-none">Qode</span>
        </div>

        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger className="inline-flex items-center gap-2 rounded-md border bg-card px-3 py-2 text-sm text-foreground hover:bg-accent">
              <span className="font-medium text-primary">QAW0001</span>
              <ChevronDown className="size-4 text-muted-foreground" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-56">
              <DropdownMenuLabel className="text-sm text-muted-foreground">Accounts</DropdownMenuLabel>
              <DropdownMenuItem>QAW0001</DropdownMenuItem>
              <DropdownMenuItem>QFH0005</DropdownMenuItem>
              <DropdownMenuItem>QTF0004</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <button
            onClick={logout}
            disabled={isPending}
            className="rounded-md border px-3 py-2 text-sm text-foreground hover:bg-accent disabled:opacity-50"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  )
}

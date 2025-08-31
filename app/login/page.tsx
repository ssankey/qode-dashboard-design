import { redirect } from "next/navigation"
import { cookies } from "next/headers"

async function loginAction(formData: FormData) {
  "use server"
  // In this demo, any non-empty email/password logs in.
  const email = String(formData.get("email") || "")
  const password = String(formData.get("password") || "")
  if (email.trim().length && password.trim().length) {
    const cookieStore = await cookies()
    cookieStore.set("qode-auth", "1", {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      // session cookie for demo purposes
    })
    redirect("/dashboard")
  }
  // fallthrough: reload page (simple non-blocking UX)
}

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-lg border bg-card p-6 card-shadow">
        <div className="mb-6">
          <h1 className="font-serif text-3xl text-primary font-bold text-center tracking-tight">Qode</h1>
          <p className="text-sm text-muted-foreground text-center mt-1">Sign in to access your dashboard.</p>
        </div>

        <form action={loginAction} className="space-y-4">
          <div className="grid gap-2">
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="h-10 rounded-md border bg-background px-3 text-sm outline-none ring-0 focus:border-ring"
              placeholder="you@example.com"
            />
          </div>
          <div className="grid gap-2">
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="h-10 rounded-md border bg-background px-3 text-sm outline-none ring-0 focus:border-ring"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            className="inline-flex h-10 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90"
          >
            Sign in
          </button>
          {/* <p className="text-xs text-muted-foreground">Demo: any email and password will sign you in locally.</p> */}
        </form>
      </div>
    </main>
  )
}
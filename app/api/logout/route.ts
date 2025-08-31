import { cookies } from "next/headers"
import { NextResponse } from "next/server"

export async function POST() {
  cookies().set("qode-auth", "", { expires: new Date(0), path: "/" })
  return NextResponse.json({ ok: true })
}

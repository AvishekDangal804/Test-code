import { NextRequest, NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function str(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > max ? null : trimmed;
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
  }

  // Honeypot filled → silently accept so bots get no signal.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = str(body.name, 200);
  const email = str(body.email, 320);
  const message = str(body.message, 5000);
  const phone = str(body.phone ?? "", 50);
  const product = str(body.product ?? "", 200);

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Please fill in your name, email and message." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  // Email delivery is not yet wired up — requires a transactional email
  // provider and real BANFF contact routing before launch.
  console.log("Contact enquiry received:", {
    name,
    email,
    phone: phone || null,
    product: product || null,
    message,
  });

  return NextResponse.json({ ok: true });
}

import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  phone?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export async function POST(request: Request) {
  let data: ContactPayload;

  try {
    data = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Geçersiz istek gövdesi." },
      { status: 400 }
    );
  }

  const name = data.name?.trim();
  const phone = data.phone?.trim();
  const message = data.message?.trim();

  if (!name || !phone || !message) {
    return NextResponse.json(
      { ok: false, error: "Ad, telefon ve mesaj alanları zorunludur." },
      { status: 422 }
    );
  }

  // TODO: Üretimde burada e-posta servisi (Resend, vb.) veya CRM entegrasyonu yapın.
  if (process.env.NODE_ENV === "development") {
    console.log("[contact] Yeni form gönderimi:", {
      name,
      phone,
      email: data.email?.trim() ?? "",
      subject: data.subject?.trim() ?? "",
      message,
      receivedAt: new Date().toISOString(),
    });
  }

  return NextResponse.json({ ok: true });
}

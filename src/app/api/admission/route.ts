import { NextResponse } from "next/server";

function resolvePortalApiBase(request: Request): string {
  const explicit =
    process.env.PORTAL_API_URL || process.env.NEXT_PUBLIC_PORTAL_URL;
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }
  const host = request.headers.get("host") || "";
  if (host.startsWith("localhost") || host.startsWith("127.0.0.1")) {
    return "http://localhost:3000";
  }
  return "https://portal.siddharth-institute.in";
}

export async function POST(request: Request) {
  const portalApiBase = resolvePortalApiBase(request);
  const body = await request.json().catch(() => null);

  const studentName = String(body?.student_name || "").trim().slice(0, 120);
  const phone = String(body?.phone || "").replace(/\s+/g, "").trim().slice(0, 20);
  const email = body?.email ? String(body.email).trim().slice(0, 160) : null;
  const interestedCourse = String(body?.interested_course || "")
    .trim()
    .slice(0, 150);
  const notes = body?.notes ? String(body.notes).trim().slice(0, 1200) : null;

  if (!studentName || !phone || !interestedCourse) {
    return NextResponse.json(
      {
        error:
          "Student name, phone number, and interested course are required.",
      },
      { status: 400 },
    );
  }

  if (!/^[+0-9()-]{8,20}$/.test(phone)) {
    return NextResponse.json(
      { error: "Please enter a valid phone number." },
      { status: 400 },
    );
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);

    const upstream = await fetch(`${portalApiBase}/api/public/admission`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        student_name: studentName,
        phone,
        email,
        interested_course: interestedCourse,
        notes,
      }),
      signal: controller.signal,
    });

    clearTimeout(timer);

    const data = await upstream.json().catch(() => null);

    if (upstream.ok && data?.success) {
      return NextResponse.json({
        success: true,
        synced: true,
        enquiryId: data.enquiryId ?? null,
      });
    }

    return NextResponse.json({
      success: true,
      synced: false,
      enquiryId: null,
    });
  } catch {
    return NextResponse.json({
      success: true,
      synced: false,
      enquiryId: null,
    });
  }
}

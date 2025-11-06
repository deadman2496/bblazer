import { NextResponse } from "next/server";
export async function POST(req: Request) {
const data = await req.json().catch(() => ({}));
// TODO: send to CRM/email provider. For now echo.
return NextResponse.json({ ok: true, received: data });
}
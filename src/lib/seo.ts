// Example: add basic security headers
import { NextResponse } from "next/server";
export function middleware() {
const res = NextResponse.next();
res.headers.set("x-frame-options", "SAMEORIGIN");
res.headers.set("x-content-type-options", "nosniff");
return res;
}
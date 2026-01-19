import { NextRequest, NextResponse } from "next/server";
import { meService } from "@/core/auth/me";

export async function GET(req: NextRequest) {
  const token = req.cookies.get("auth.token")?.value;

  if (!token) {
    return NextResponse.json({ usuario: null }, { status: 401 });
  }

  const user = await meService(token);

  if (!user) {
    return NextResponse.json({ usuario: null }, { status: 401 });
  }

  return NextResponse.json({ usuario: user });
}

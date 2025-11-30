import { NextResponse } from "next/server";
import { meService } from "@/src/backend/auth/me";

export async function GET(req: Request) {
  const token = req.headers.get("authorization")?.replace("Bearer ", "");

  if (!token) {
    return NextResponse.json({ erro: "Token ausente" }, { status: 401 });
  }

  const user = await meService(token);

  if (!user) {
    return NextResponse.json({ erro: "Token inválido" }, { status: 401 });
  }

  return NextResponse.json(user);
}

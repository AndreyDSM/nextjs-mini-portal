import { NextResponse } from "next/server";
import prisma from "@brportais/prisma";

export async function GET() {
  try {
    const total = await prisma.usuario.count();
    return NextResponse.json({ ok: true, total });
  } catch (e: any) {
    return NextResponse.json({ ok: false, erro: e.message }, { status: 500 });
  }
}

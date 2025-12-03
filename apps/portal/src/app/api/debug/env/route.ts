import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    DATABASE_URL: process.env.DATABASE_URL ?? "NÃO CARREGADO",
    NODE_ENV: process.env.NODE_ENV,
  });
}

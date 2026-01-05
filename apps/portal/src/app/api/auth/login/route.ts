import { NextResponse } from "next/server";
import { loginService } from "@/src/core/auth/login";

export async function POST(req: Request) {
  const { email, senha } = await req.json();

  const clienteId = req.headers.get("x-cliente-id") || undefined;

  const result = await loginService(email, senha, clienteId);

  if (!result.sucesso) {
    return NextResponse.json(result, { status: 401 });
  }

  if (!result.token) {
    return NextResponse.json(
      { sucesso: false, erro: "Token não gerado." },
      { status: 500 }
    );
  }

  const res = NextResponse.json({
    sucesso: true,
    usuario: result.usuario,
  });

  res.cookies.set("auth.token", result.token, {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });

  return res;
}

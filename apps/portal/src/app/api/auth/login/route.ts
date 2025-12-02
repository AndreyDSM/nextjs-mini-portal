import { NextResponse } from "next/server";
import { loginService } from "@/src/backend/auth/login";

export async function POST(req: Request) {
  const { email, senha } = await req.json();

  const clienteId = req.headers.get("x-cliente-id") || undefined;

  const result = await loginService(email, senha, clienteId);

  if (!result.sucesso) {
    return NextResponse.json(result, { status: 401 });
  }

  const res = NextResponse.json(result);

  if (!result.token) {
    return NextResponse.json({ erro: "Token não gerado." }, { status: 500 });
  }

  res.cookies.set("auth.token", result.token, {
    httpOnly: true,
    path: "/",
  });

  return res;
}

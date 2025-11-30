import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const dominio = req.headers.get("host") ?? "localhost:3000";

  const apiRes = await fetch(
    `${req.nextUrl.origin}/api/tenant/resolve?dominio=${dominio}`
  );

  const data = await apiRes.json().catch(() => null);

  if (!apiRes.ok || !data?.sucesso) {
    return NextResponse.rewrite(new URL("/erro-dominio", req.url));
  }

  const clienteId = data.cliente.id;
  const res = NextResponse.next();
  res.cookies.set("clienteId", clienteId, { path: "/" });

  return res;
}

export const config = {
  matcher: ["/((?!_next|static|.*\\..*).*)"],
};

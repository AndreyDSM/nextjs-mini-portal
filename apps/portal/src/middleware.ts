import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const BASE_URL_AUTH =
  process.env.NEXT_PUBLIC_BASE_URL_AUTH || "http://localhost:3000/api";


export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const host = req.headers.get("host") || "";

  try {
    // =========================================================
    // 1) MULTI-TENANT — Detecta cliente pelo domínio
    // =========================================================
    const url = new URL(`${BASE_URL_AUTH}/public/clientes/dominio`);
    url.searchParams.set("dominio", host);

    const apiRes = await fetch(url.toString());
    const data = await apiRes.json();

    if (apiRes.status === 404 || !data?.sucesso || !data?.cliente?.id) {
      return NextResponse.rewrite(new URL("/erro-dominio", req.url));
    }

    const clienteId = data.cliente.id;

    const res = NextResponse.next();
    res.cookies.set("clienteId", clienteId, {
      path: "/",
      httpOnly: false, // importante para uso no frontend
    });

    const token = req.cookies.get("auth.token")?.value;

    // =========================================================
    // 2) Rotas públicas
    // =========================================================
    const publicRoutes = [
      "/",
      "/erro-dominio",
      "/favicon.ico",
      "/manifest.json",
      "/robots.txt",
    ];

    if (
      publicRoutes.includes(pathname) ||
      pathname.startsWith("/_next") ||
      pathname.startsWith("/api/public")
    ) {
      return res;
    }

    // =========================================================
    // 3) Login
    // =========================================================
    if (pathname.startsWith("/login")) {
      if (token) return NextResponse.redirect(new URL("/dashboard", req.url));
      return res;
    }

    // =========================================================
    // 4) Rotas públicas do portal (por cliente)
    // =========================================================
    const portalPublico = [
      "/despesas",
      "/esic",
      "/licitacoes",
      "/ouvidoria",
      "/portal",
      "/transparencia",
    ];

    if (portalPublico.some((m) => pathname.startsWith(m))) {
      return res;
    }

    // =========================================================
    // 5) Rotas protegidas (Dashboard Admin)
    // =========================================================
    if (pathname.startsWith("/dashboard")) {
      if (!token) {
        return NextResponse.redirect(new URL("/login", req.url));
      }
      return res;
    }

    return res;
  } catch (err) {
    console.error("Erro no middleware tenant:", err);
    return NextResponse.rewrite(new URL("/erro-dominio", req.url));
  }
}

export const config = {
    matcher: [
      "/((?!api|_next|static|icons|images|favicon.ico|robots.txt|manifest.json|assets).*)",
    ],
  };
  
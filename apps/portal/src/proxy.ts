import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";

export const runtime = "nodejs";

export default async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const host = req.headers.get("host") || "";

  try {
    const semPorta = host.split(":")[0];
    const dominioComPorta = `${semPorta}:3000`;

    const cliente = await prisma.cliente.findFirst({
      where: {
        OR: [
          { dominio: semPorta },
          { dominio: dominioComPorta },
          { dominio: host },

          { dominioDev: semPorta },
          { dominioDev: dominioComPorta },
          { dominioDev: host },
        ],
      },
    });

    if (!cliente) {
      return NextResponse.rewrite(new URL("/erro-dominio", req.url));
    }

    const res = NextResponse.next();

    res.cookies.set("clienteId", cliente.id, {
      path: "/",
      httpOnly: false,
    });

    const token = req.cookies.get("auth.token")?.value;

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

    if (pathname.startsWith("/login")) {
      if (token) return NextResponse.redirect(new URL("/dashboard", req.url));
      return res;
    }

    const portalPublico = ["/despesas", "/esic", "/licitacoes", "/ouvidoria", "/portal", "/estrutura_organizacional"];

    if (portalPublico.some((p) => pathname.startsWith(p))) {
      return res;
    }

    if (pathname.startsWith("/dashboard")) {
      if (!token) return NextResponse.redirect(new URL("/login", req.url));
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

import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { validarToken } from "@/src/core/lib/token";

export const runtime = "nodejs";

export default async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const host = req.headers.get("host") || "";

  try {
    /**
     * -----------------------------
     * MULTI-TENANT (domínio)
     * -----------------------------
     */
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

    // Cliente sempre disponível no front
    res.cookies.set("clienteId", cliente.id, {
      path: "/",
      httpOnly: false,
    });

    /**
     * -----------------------------
     * AUTENTICAÇÃO
     * -----------------------------
     */
    const token = req.cookies.get("auth.token")?.value;
    const claims = token ? validarToken(token) : null;

    /**
     * -----------------------------
     * ROTAS PÚBLICAS ABSOLUTAS
     * -----------------------------
     */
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

    /**
     * -----------------------------
     * LOGIN
     * -----------------------------
     */
    if (pathname.startsWith("/login")) {
      if (claims) {
        return NextResponse.redirect(new URL("/dashboard", req.url));
      }
      return res;
    }

    /**
     * -----------------------------
     * PORTAL PÚBLICO (TRANSPARÊNCIA)
     * -----------------------------
     */
    const portalPublico = [
      "/despesas",
      "/esic",
      "/licitacoes",
      "/ouvidoria",
      "/portal",
      "/estrutura_organizacional",
      "/licitacoes_contratos",
    ];

    if (portalPublico.some((p) => pathname.startsWith(p))) {
      return res;
    }

    /**
     * -----------------------------
     * DASHBOARD (PROTEGIDO)
     * -----------------------------
     */
    if (pathname.startsWith("/dashboard")) {
      if (!claims) {
        const redirect = NextResponse.redirect(
          new URL("/login", req.url)
        );
        redirect.cookies.delete("auth.token");
        return redirect;
      }

      // (opcional) RBAC por módulo
      // if (!claims.modulos.includes("ADMIN")) {
      //   return NextResponse.redirect(new URL("/sem-permissao", req.url));
      // }

      return res;
    }

    /**
     * -----------------------------
     * FALLBACK
     * -----------------------------
     */
    return res;
  } catch (err) {
    console.error("Erro no middleware tenant:", err);
    return NextResponse.rewrite(new URL("/erro-dominio", req.url));
  }
}

/**
 * -----------------------------
 * MATCHER
 * -----------------------------
 */
export const config = {
  matcher: [
    "/((?!api|_next|static|icons|images|favicon.ico|robots.txt|manifest.json|assets).*)",
  ],
};

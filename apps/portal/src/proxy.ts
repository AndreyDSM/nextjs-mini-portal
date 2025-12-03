import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";

// === Roteamento em modo Proxy ===
export const runtime = "nodejs"; // <--- ESSENCIAL: DESATIVA EDGE E USA NODE NORMAL

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const host = req.headers.get("host") || "";

  try {
    // =========================================================
    // 1) MULTI-TENANT SEM FETCH
    // =========================================================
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

    // =========================================================
    // 2) Rotas públicas
    // =========================================================
    const publicRoutes = ["/", "/erro-dominio", "/favicon.ico", "/manifest.json", "/robots.txt"];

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
    // 4) Portal Público
    // =========================================================
    const portalPublico = ["/despesas", "/esic", "/licitacoes", "/ouvidoria", "/portal"];
    if (portalPublico.some((p) => pathname.startsWith(p))) {
      return res;
    }

    // =========================================================
    // 5) Dashboard (protegido)
    // =========================================================
    if (pathname.startsWith("/dashboard")) {
      if (!token) return NextResponse.redirect(new URL("/login", req.url));
      return res;
    }

    return res;
  } catch (err) {
    console.error("Erro no proxy tenant:", err);
    return NextResponse.rewrite(new URL("/erro-dominio", req.url));
  }
}

// === Matcher do Proxy ===
export const config = {
  matcher: [
    "/((?!api|_next|static|icons|images|favicon.ico|robots.txt|manifest.json|assets).*)",
  ],
};

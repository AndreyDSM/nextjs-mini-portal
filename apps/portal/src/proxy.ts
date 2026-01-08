import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { requireTenantModule } from "@/core/tenants/requireTenantModule";


export default async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const host = req.headers.get("host") || "";

  /**
   * =====================================
   * 1. NUNCA INTERCEPTAR API / ASSETS
   * =====================================
   */
  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon") ||
    pathname.startsWith("/assets") ||
    pathname.startsWith("/icons") ||
    pathname.startsWith("/images")
  ) {
    return NextResponse.next();
  }

  /**
   * =====================================
   * 2. RESOLUÇÃO DO TENANT (DOMÍNIO)
   * =====================================
   */
  const semPorta = host.split(":")[0];
  const dominioComPorta = `${semPorta}:3000`;

  const cliente = await prisma.cliente.findFirst({
    where: {
      OR: [
        { dominio: semPorta },
        { dominio: dominioComPorta },
        { dominioDev: semPorta },
        { dominioDev: dominioComPorta },
      ],
    },
    select: {
      id: true,
      ativo: true,
    },
  });

  if (!cliente || !cliente.ativo) {
    return NextResponse.rewrite(new URL("/erro-dominio", req.url));
  }

  /**
   * =====================================
   * 3. ROTAS → MÓDULOS
   * =====================================
   */
  const ROTAS_MODULOS: Record<string, string> = {
    "/estrutura_organizacional": "ESTRUTURA_ORGANIZACIONAL",
    "/esic": "ESIC",
    "/ouvidoria": "OUVIDORIA",
    "/despesas": "DESPESAS",
    "/licitacoes_contratos": "LICITACOES",
    "/servidores_remuneracao": "SERVIDORES",
    "/almoxarifado": "ALMOXARIFADO",
  };

  const moduloNecessario = Object.entries(ROTAS_MODULOS).find(
    ([rota]) => pathname === rota || pathname.startsWith(`${rota}/`)
  )?.[1];

  /**
   * =====================================
   * 4. CONTROLE DE MÓDULO
   * =====================================
   */
  if (moduloNecessario) {
    const permitido = await requireTenantModule({
      clienteId: cliente.id,
      modulo: moduloNecessario,
    });

    if (!permitido) {
      return NextResponse.redirect(
        new URL("/modulo-indisponivel", req.url)
      );
    }
  }

  return NextResponse.next();
}

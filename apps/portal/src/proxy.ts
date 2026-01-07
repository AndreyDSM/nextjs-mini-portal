import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@brportais/prisma";
import { requireTenantModule } from "@/core/tenants/requireTenantModule";

export default async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const host = req.headers.get("host") || "";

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
  });

  if (!cliente) {
    return NextResponse.rewrite(new URL("/erro-dominio", req.url));
  }

  const ROTAS_MODULOS: Record<string, string> = {
    "/estrutura_organizacional": "ESTRUTURA_ORGANIZACIONAL",
    "/esic": "ESIC",
    "/ouvidoria": "OUVIDORIA",
    "/despesas": "DESPESAS",
    "/licitacoes_contratos": "LICITACOES",
    "/servidores_remuneracao": "SERVIDORES",
  };

  const moduloNecessario = Object.entries(ROTAS_MODULOS).find(
    ([rota]) => pathname.startsWith(rota)
  )?.[1];

  if (moduloNecessario) {
    const permitido = await requireTenantModule({
      clienteId: cliente.id,
      modulo: moduloNecessario,
    });

    if (!permitido) {
      return NextResponse.rewrite(
        new URL("/modulo-indisponivel", req.url)
      );
    }
  }

  return NextResponse.next();
}

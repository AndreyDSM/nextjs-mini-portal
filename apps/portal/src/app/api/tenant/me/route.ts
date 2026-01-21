import { NextRequest, NextResponse } from "next/server";
import { findTenantByDomain } from "@/core/tenants/findTenantByDomain";

export async function GET(req: NextRequest) {
  const host =
    req.headers.get("x-forwarded-host")?.split(":")[0] ||
    req.headers.get("host")?.split(":")[0] ||
    null;

  console.log("🔎 tenant/me — domínio recebido:", host);

  if (!host) {
    return NextResponse.json(
      { sucesso: false, mensagem: "Host não identificado." },
      { status: 400 }
    );
  }

  const cliente = await findTenantByDomain(host);

  if (!cliente) {
    return NextResponse.json(
      { sucesso: false, mensagem: "Cliente não encontrado." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    sucesso: true,
    cliente: {
      id: cliente.id,
      nome: cliente.nome,
      dominio: cliente.dominio,
      dominioDev: cliente.dominioDev,
      logoUrl: cliente.logoUrl,
      modulos: cliente.modulos?.map((m: any) => ({
        codigo: m.modulo.codigo, 
        nome: m.modulo.nome,
      })) ?? [],
    },
  });
  
  
}

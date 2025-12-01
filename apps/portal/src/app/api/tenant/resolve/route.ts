import { NextRequest, NextResponse } from "next/server";
import { findTenantByDomain } from "@/src/backend/tenants/findTenantByDomain";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const dominioBruto = searchParams.get("dominio");

  // se NÃO receber domínio via query, pegar dos headers
  let domain =
    dominioBruto?.split(":")[0] ||
    req.headers.get("x-forwarded-host")?.split(":")[0] ||
    req.headers.get("host")?.split(":")[0];

  console.log("🔎 Dominio recebido:", domain);

  if (!domain)
    return NextResponse.json(
      { sucesso: false, mensagem: "Domínio não informado" },
      { status: 400 }
    );

  const cliente = await findTenantByDomain(domain);

  if (!cliente)
    return NextResponse.json(
      {
        sucesso: false,
        mensagem: "Cliente não encontrado",
      },
      { status: 404 }
    );

  return NextResponse.json({
    sucesso: true,
    cliente,
  });
}

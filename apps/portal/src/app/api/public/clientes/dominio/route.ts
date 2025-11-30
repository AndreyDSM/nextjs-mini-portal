import { NextResponse } from "next/server";
import { prisma } from "@/src/backend/lib/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const dominio = searchParams.get("dominio");

  if (!dominio) {
    return NextResponse.json(
      { sucesso: false, erro: "Domínio não informado" },
      { status: 400 }
    );
  }

  try {
    // Exemplo de busca: você já deve ter o SUPERADMIN criado.
    // Aqui, você deve ajustar conforme seu modelo "Cliente"
    const cliente = await prisma.cliente.findFirst({
      where: { dominioDev: dominio }, // <- altere conforme seu schema
    });

    if (!cliente) {
      return NextResponse.json(
        { sucesso: false, erro: "Cliente não encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      sucesso: true,
      cliente,
    });
  } catch (err) {
    console.error("Erro na API de tenants:", err);
    return NextResponse.json(
      { sucesso: false, erro: "Erro interno do servidor" },
      { status: 500 }
    );
  }
}

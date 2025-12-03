import { NextRequest, NextResponse } from "next/server";
import prisma, { TipoManifestacao, StatusManifestacao } from "@brportais/prisma";
import { z } from "zod";
import { getUserFromRequest } from "@/src/core/auth/getUserFromRequest";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";

const schema = z.object({
  tipo: z.nativeEnum(TipoManifestacao),
  descricao: z.string().min(3),
});

function gerarProtocolo() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const rand = Math.random().toString().slice(2, 8);
  return `${y}${m}${dd}-${rand}`;
}

export async function POST(req: NextRequest) {
  try {
    // 🔹 Multi-tenant seguro
    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const body = await req.json();
    const data = schema.parse(body);

    const user = await getUserFromRequest();
    const usuarioId = user?.usuarioId ?? null;

    // Garantir protocolo único
    let protocolo = gerarProtocolo();
    for (let attempt = 0; attempt < 5; attempt++) {
      const exists = await prisma.manifestacao.findFirst({
        where: { clienteId, protocolo },
      });
      if (!exists) break;
      protocolo = gerarProtocolo();
    }

    const prazoResposta = new Date();
    prazoResposta.setDate(prazoResposta.getDate() + 20);

    const created = await prisma.manifestacao.create({
      data: {
        clienteId,
        tipo: data.tipo,
        descricao: data.descricao,
        usuarioId,
        prazoResposta,
        protocolo,
        status: StatusManifestacao.ABERTO,
      },
      select: {
        id: true,
        protocolo: true,
        prazoResposta: true,
        status: true,
      },
    });

    return NextResponse.json({ sucesso: true, ...created }, { status: 201 });

  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err?.message ?? "ERRO_INESPERADO" },
      { status: 500 }
    );
  }
}

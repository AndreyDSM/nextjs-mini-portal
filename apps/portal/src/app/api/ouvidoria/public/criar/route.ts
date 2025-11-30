import { NextRequest, NextResponse } from "next/server";
import prisma from "@/src/backend/lib/prisma";
import { z } from "zod";
import { TipoManifestacao, StatusManifestacao } from "@prisma/client";
import { getUserFromRequest } from "@/src/backend/auth/getUserFromRequest";
import { getClienteByRequest } from "@/src/backend/tenants/getClienteByRequest";

const schema = z.object({
  tipo: z.nativeEnum(TipoManifestacao),
  descricao: z.string().min(3),
  usuarioId: z.preprocess(
    v => (v === "" || v === undefined || v === null ? null : v),
    z.string().uuid().nullable()
  ),
});

function gerarProtocolo() {
  const d = new Date();
  const y = d.getFullYear().toString();
  const m = (d.getMonth() + 1).toString().padStart(2, "0");
  const dd = d.getDate().toString().padStart(2, "0");
  const rand = Math.random().toString().slice(2, 8);
  return `${y}${m}${dd}-${rand}`;
}

export async function POST(req: NextRequest) {
  try {
    const user = await getUserFromRequest();

    let clienteId = user?.clienteId ?? null;

    // MODO ANÔNIMO → descobrir pelo domínio
    if (!clienteId) {
      const tenant = await getClienteByRequest(req);
      if (!tenant) {
        return NextResponse.json(
          { sucesso: false, erro: "CLIENTE_NAO_ENCONTRADO" },
          { status: 400 }
        );
      }
      clienteId = tenant.id;
    }

    // 🔒 SEMPRE VERIFICAR SE O CLIENTE EXISTE
    const cliente = await prisma.cliente.findUnique({
      where: { id: clienteId },
    });

    if (!cliente) {
      return NextResponse.json(
        { sucesso: false, erro: "CLIENTE_INVALIDO" },
        { status: 400 }
      );
    }

    const data = schema.parse(await req.json());

    const prazo = new Date();
    prazo.setDate(prazo.getDate() + 20);

    let protocolo = gerarProtocolo();
    for (let i = 0; i < 5; i++) {
      const exists = await prisma.manifestacao.findFirst({
        where: { clienteId, protocolo },
      });
      if (!exists) break;
      protocolo = gerarProtocolo();
    }

    const created = await prisma.manifestacao.create({
      data: {
        clienteId,
        tipo: data.tipo,
        descricao: data.descricao,
        status: StatusManifestacao.ABERTO,
        protocolo,
        prazoResposta: prazo,
        usuarioId: user?.usuarioId ?? data.usuarioId ?? null,
      },
      select: {
        id: true,
        protocolo: true,
        status: true,
        prazoResposta: true,
      },
    });

    return NextResponse.json({ sucesso: true, ...created }, { status: 201 });
  } catch (err: any) {
    if (err?.issues) {
      return NextResponse.json(
        { sucesso: false, erro: "VALIDACAO", issues: err.issues },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { sucesso: false, erro: err?.message ?? "Erro inesperado" },
      { status: 500 }
    );
  }
}

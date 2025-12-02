import { NextRequest, NextResponse } from "next/server";
import prisma, { TipoManifestacao, StatusManifestacao } from "@brportais/prisma";
import { z } from "zod";
import { getUserFromRequest } from "@/src/backend/auth/getUserFromRequest";

const schema = z.object({
  tipo: z.nativeEnum(TipoManifestacao),
  descricao: z.string().min(3),
  usuarioId: z.preprocess(
    v => (v === "" || v === null ? null : v),
    z.string().uuid().nullable()
  ),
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
 
    const headerClienteId = req.headers.get("x-cliente-id");

    if (!headerClienteId || headerClienteId.trim() === "") {
      return NextResponse.json(
        { sucesso: false, erro: "CLIENTE_HEADER_OBRIGATORIO" },
        { status: 400 }
      );
    }

    const clienteId = headerClienteId.trim();

    const cliente = await prisma.cliente.findUnique({
      where: { id: clienteId },
    });

    if (!cliente) {
      return NextResponse.json(
        { sucesso: false, erro: "CLIENTE_INVALIDO" },
        { status: 400 }
      );
    }

    const user = await getUserFromRequest();


    const usuarioId = user?.usuarioId ?? null;

    const data = schema.parse(await req.json());

    let protocolo = gerarProtocolo();
    for (let i = 0; i < 5; i++) {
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
      { sucesso: false, erro: err?.message },
      { status: 500 }
    );
  }
}

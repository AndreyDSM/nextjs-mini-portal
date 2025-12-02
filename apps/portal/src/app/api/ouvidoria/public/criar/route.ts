import { NextRequest, NextResponse } from "next/server";
import prisma, { TipoManifestacao, StatusManifestacao } from "@brportais/prisma";
import { z } from "zod";
import { getUserFromRequest } from "@/src/backend/auth/getUserFromRequest";
import { getClienteByRequest } from "@/src/backend/tenants/getClienteByRequest";

//
// -------------------------------
// VALIDATION SCHEMA
// -------------------------------
const schema = z.object({
  tipo: z.nativeEnum(TipoManifestacao),
  descricao: z.string().min(3),
  usuarioId: z.preprocess(
    v => (v === "" || v === undefined || v === null ? null : v),
    z.string().uuid().nullable()
  ),
});

//
// -------------------------------
// PROTOCOLO
// -------------------------------
function gerarProtocolo() {
  const d = new Date();
  const y = d.getFullYear().toString();
  const m = (d.getMonth() + 1).toString().padStart(2, "0");
  const dd = d.getDate().toString().padStart(2, "0");
  const rand = Math.random().toString().slice(2, 8);
  return `${y}${m}${dd}-${rand}`;
}

//
// -------------------------------
// HANDLER PRINCIPAL
// -------------------------------
export async function POST(req: NextRequest) {
  try {
    // 🔐 Recupera usuário autenticado (pode ser anônimo)
    const user = await getUserFromRequest();

    // Em rotas autenticadas → clienteId vem do token
    let clienteId: string | null = user?.clienteId ?? null;

    // Se for anônimo, descobrir via domínio (multi-tenant)
    if (!clienteId) {
      const tenant = await getClienteByRequest(req);
      if (!tenant) {
        return NextResponse.json(
          { sucesso: false, erro: "CLIENTE_NAO_ENCONTRADO" },
          { status: 400 }
        );
      }
      clienteId = tenant.id; // agora temos um id válido
    }

    // Segurança extra → clienteId deve ser válido
    if (!clienteId) {
      return NextResponse.json(
        { sucesso: false, erro: "CLIENTE_INVALIDO" },
        { status: 400 }
      );
    }

    // Agora clienteId é **string garantidamente**
    const cid = clienteId;

    // Verifica se cliente existe
    const cliente = await prisma.cliente.findUnique({
      where: { id: cid },
    });

    if (!cliente) {
      return NextResponse.json(
        { sucesso: false, erro: "CLIENTE_INVALIDO" },
        { status: 400 }
      );
    }

    // Valida body
    const data = schema.parse(await req.json());

    // Calcula prazo
    const prazoResposta = new Date();
    prazoResposta.setDate(prazoResposta.getDate() + 20);

    // Gera protocolo único
    let protocolo = gerarProtocolo();
    for (let i = 0; i < 5; i++) {
      const exists = await prisma.manifestacao.findFirst({
        where: { clienteId: cid, protocolo },
      });
      if (!exists) break;
      protocolo = gerarProtocolo();
    }

    // Cria manifestação
    const created = await prisma.manifestacao.create({
      data: {
        clienteId: cid,
        tipo: data.tipo,
        descricao: data.descricao,
        status: StatusManifestacao.ABERTO,
        protocolo,
        prazoResposta,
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

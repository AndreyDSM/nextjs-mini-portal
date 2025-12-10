import { NextRequest, NextResponse } from "next/server";
import prisma, { FaseDespesa } from "@brportais/prisma";
import { z } from "zod";
import { pt } from "zod/locales";
import { getUserFromRequest } from "@/src/core/auth/getUserFromRequest";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";
import { requireAdmin } from "@/src/core/auth/permissions";

z.config(pt());

const schema = z.object({
  exercicio: z
    .number("O exercício deve ser um número.")
    .min(2000, "O exercício deve ser maior ou igual a 2000."),
  dataRegistro: z.coerce.date("A data de registro deve ser uma data válida."),
  dataEmpenho: z.coerce
    .date("A data de empenho deve ser uma data válida.")
    .nullable()
    .optional(),
  dataLiquidacao: z.coerce
    .date("A data de liquidação deve ser uma data válida.")
    .nullable()
    .optional(),
  dataPagamento: z.coerce
    .date("A data de pagamento deve ser uma data válida.")
    .nullable()
    .optional(),
  numeroEmpenho: z.string().nullable().optional(),
  numeroLiquidacao: z.string().nullable().optional(),
  numeroPagamento: z.string().nullable().optional(),
  fase: z.enum(Object.values(FaseDespesa)),
  valorEmpenhado: z
    .union(
      [z.string(), z.number()],
      "Valor empenhado deve ser número ou string."
    )
    .optional()
    .refine((v) => !v || v !== "", {
      message: "O valor empenhado não pode estar vazio.",
    }),
  valorLiquidado: z
    .union(
      [z.string(), z.number()],
      "Valor liquidado deve ser número ou string."
    )
    .optional(),
  valorPago: z
    .union([z.string(), z.number()], "Valor pago deve ser número ou string.")
    .optional(),
  descricao: z
    .string("A descrição deve ser um texto.")
    .min(1, "A descrição não pode estar vazia."),
  orgaoSuperiorId: z
    .uuidv4("O campo orgaoSuperiorId deve ser um UUID válido.")
    .nullable()
    .optional(),
  unidadeOrcId: z
    .uuidv4("O campo unidadeOrcId deve ser um UUID válido.")
    .nullable()
    .optional(),
  funcao: z.string().nullable().optional(),
  subfuncao: z.string().nullable().optional(),
  programa: z.string().nullable().optional(),
  acao: z.string().nullable().optional(),
  categoriaEconomica: z.string().nullable().optional(),
  grupoDespesa: z.string().nullable().optional(),
  modalidadeAplicacao: z.string().nullable().optional(),
  elementoDespesa: z.string().nullable().optional(),
  subelemento: z.string().nullable().optional(),
  fonteRecurso: z.string().nullable().optional(),
  credorId: z.uuidv4("CredorId inválido.").nullable().optional(),
  cpfCnpjFavorecido: z
    .string()
    .nullable()
    .optional()
    .refine((v) => !v || v.length >= 11, "CPF/CNPJ inválido."),
  nomeFavorecido: z.string().nullable().optional(),
  modalidadeLicitacao: z.string().nullable().optional(),
  numeroLicitacao: z.string().nullable().optional(),
  anoLicitacao: z
    .number("Ano da licitação deve ser um número.")
    .nullable()
    .optional(),
});

export async function GET(req: NextRequest) {
  try {
    const adminUser = await requireAdmin();

    if (adminUser instanceof NextResponse) {
      return adminUser;
    }

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const { searchParams } = req.nextUrl;
    const pagina = Number(searchParams.get("pagina")) || 1;
    const limite = Number(searchParams.get("limite")) || 25;
    const ano = Number(searchParams.get("ano"));
    const credorId = searchParams.get("credorId");
    const dataInicial = searchParams.get("dataInicial");
    const dataFinal = searchParams.get("dataFinal");
    const numero = searchParams.get("numero");
    const skip = (pagina - 1) * limite;

    const [faqs, total] = await prisma.$transaction([
      prisma.empenho.findMany({
        where: {
          clienteId,
          ...(ano && { ano }),
          ...(credorId && { credorId }),
          ...(numero && { numero }),
          ...(dataInicial &&
            dataFinal && {
              criadoEm: {
                gte: new Date(dataInicial),
                lte: new Date(dataFinal),
              },
            }),
        },
        skip,
        take: limite,
      }),
      prisma.faq.count({
        where: { clienteId, excluidoEm: null },
      }),
    ]);

    return NextResponse.json({
      sucesso: true,
      faqs,
      pagina,
      limite,
      total,
      totalPages: Math.ceil(total / limite),
    });
  } catch (err: unknown) {
     const msgError = err instanceof Error ? err.message : "ERRO_INESPERADO";

    return NextResponse.json(
      { sucesso: false, erro: msgError },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const adminUser = await requireAdmin();

    if (adminUser instanceof NextResponse) {
      return adminUser;
    }

    const tenant = await resolveTenant(req);
    if (tenant instanceof NextResponse) return tenant;
    const { clienteId } = tenant;

    const body = await req.json();
    const dataParsed = await schema.safeParseAsync(body);

    if (!dataParsed.success) {
      const msgError = body.error.issues[0].message;
      return NextResponse.json(
        { sucesso: false, erro: msgError },
        { status: 400 }
      );
    }

    const user = await getUserFromRequest();
    const usuarioId = user?.usuarioId;

    const despesa = await prisma.despesa.create({
      data: {
        ...dataParsed.data,
        usuarioId: usuarioId,
        clienteId: clienteId,
        criadoEm: new Date(),
        atualizadoEm: new Date(),
      },
    });

    return NextResponse.json({ sucesso: true, despesa }, { status: 201 });
  } catch (err: unknown) {
    const msgError = err instanceof Error ? err.message : "ERRO_INESPERADO";

    return NextResponse.json(
      { sucesso: false, erro: msgError },
      { status: 500 }
    );
  }
}

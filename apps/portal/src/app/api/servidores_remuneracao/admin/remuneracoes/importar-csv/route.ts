import { NextRequest, NextResponse } from "next/server";
import {prisma} from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { parse } from "csv-parse/sync";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

/* =========================
   TIPAGEM DO CSV
========================= */
type CsvRow = {
  matricula: string;
  tipoItem: "VENCIMENTO" | "DESCONTO" | "GRATIFICACAO";
  nomeItem: string;
  valor: string;
};

export async function POST(req: NextRequest) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId, usuarioId } = auth; 

    /* =========================
       FORM DATA
    ========================= */
    const formData = await req.formData();

    const file = formData.get("file");
    const ano = Number(formData.get("ano"));
    const mes = Number(formData.get("mes"));

    if (!(file instanceof File)) {
      return NextResponse.json(
        { sucesso: false, erro: "Arquivo CSV não informado" },
        { status: 400 }
      );
    }

    if (!ano || !mes || mes < 1 || mes > 12) {
      return NextResponse.json(
        { sucesso: false, erro: "Ano ou mês inválidos" },
        { status: 400 }
      );
    }

    const competencia = new Date(ano, mes - 1, 1);

    /* =========================
       LEITURA DO CSV
    ========================= */
    const csvText = await file.text();

    const rows = parse(csvText, {
      columns: true,
      skip_empty_lines: true,
      trim: true,
    }) as CsvRow[];

    if (!rows.length) {
      return NextResponse.json(
        { sucesso: false, erro: "CSV vazio" },
        { status: 400 }
      );
    }

    /* =========================
       AGRUPAR POR MATRÍCULA
    ========================= */
    const agrupado = new Map<
      string,
      {
        itens: {
          tipo: "VENCIMENTO" | "DESCONTO" | "GRATIFICACAO";
          nome: string;
          valor: number;
        }[];
      }
    >();

    for (const row of rows) {
      if (!row.matricula || !row.tipoItem || !row.nomeItem || !row.valor) {
        throw new Error("Linha inválida no CSV");
      }

      const valor = Number(row.valor);
      if (Number.isNaN(valor) || valor < 0) {
        throw new Error(`Valor inválido para matrícula ${row.matricula}`);
      }

      if (!agrupado.has(row.matricula)) {
        agrupado.set(row.matricula, { itens: [] });
      }

      agrupado.get(row.matricula)!.itens.push({
        tipo: row.tipoItem,
        nome: row.nomeItem,
        valor,
      });
    }

    /* =========================
       PROCESSAMENTO
    ========================= */
    let criadas = 0;
    let ignoradas = 0;
    let erros = 0;

    for (const [matricula, { itens }] of agrupado.entries()) {
      const servidor = await prisma.servidor.findFirst({
        where: {
          clienteId,
          matricula,
          ativo: true,
        },
        include: {
          vinculos: {
            where: {
              ativo: true,
              inicio: { lte: competencia },
              OR: [{ fim: null }, { fim: { gte: competencia } }],
            },
          },
        },
      });

      if (!servidor || servidor.vinculos.length !== 1) {
        erros++;
        continue;
      }

      const vinculo = servidor.vinculos[0];

      const existente = await prisma.servidorRemuneracao.findFirst({
        where: {
          clienteId,
          vinculoId: vinculo.id,
          ano,
          mes,
        },
      });

      if (existente) {
        ignoradas++;
        continue;
      }

      const remuneracaoBruta = itens
        .filter(i => i.tipo !== "DESCONTO")
        .reduce((s, i) => s + i.valor, 0);

      const descontos = itens
        .filter(i => i.tipo === "DESCONTO")
        .reduce((s, i) => s + i.valor, 0);

      await prisma.servidorRemuneracao.create({
        data: {
          clienteId,
          usuarioId,
          vinculoId: vinculo.id,
          ano,
          mes,
          remuneracaoBruta,
          descontos,
          remuneracaoLiquida: remuneracaoBruta - descontos,
          itens: {
            create: itens,
          },
        },
      });

      criadas++;
    }

    /* =========================
       RETORNO
    ========================= */
    return NextResponse.json({
      sucesso: true,
      resumo: {
        totalServidores: agrupado.size,
        criadas,
        ignoradas,
        erros,
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { sucesso: false, erro: err.message },
      { status: 500 }
    );
  }
}

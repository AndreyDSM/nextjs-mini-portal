import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { requireTenantAdmin } from "@/core/auth/permissions";
import { format } from "fast-csv";
import { PassThrough } from "stream";
import { GLOBAL_ROLES } from "@/core/auth/perfisAcesso";
import { guard } from "@/core/auth/guards";

/**
 * ============================
 * GET — EXPORTAR EMPENHOS (CSV)
 * ============================
 */
export async function GET(req: NextRequest) {
  try {
    const auth = await guard(req, {
      globalRoles: GLOBAL_ROLES.ADMIN_ONLY,
    });
    if (auth instanceof NextResponse) return auth;
    
    const { clienteId } = auth; 

    const csvStream = format({ headers: true });
    const stream = new PassThrough();

    csvStream.pipe(stream);

    (async () => {
      try {
        const batchSize = 200;
        let skip = 0;

        while (true) {
          const empenhos = await prisma.empenho.findMany({
            take: batchSize,
            skip,
            where: {
              clienteId,
              excluidoEm: null,
            },
            orderBy: {
              criadoEm: "asc",
            },
            select: {
              numeroEmpenho: true,
              ano: true,
              descricao: true,
              valorEmpenhado: true,
              dataEmpenho: true,
            },
          });

          if (empenhos.length === 0) break;

          for (const e of empenhos) {
            csvStream.write({
              numero: e.numeroEmpenho,
              ano: e.ano,
              descricao: e.descricao,
              valor_empenhado: e.valorEmpenhado,
              data_empenho: e.dataEmpenho,
            });
          }

          skip += batchSize;
        }

        csvStream.end();
      } catch (err) {
        csvStream.destroy(err as Error);
      }
    })();

    return new Response(stream as never, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="empenhos.csv"`,
      },
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "ERRO_INESPERADO";
    return NextResponse.json({ sucesso: false, erro: msg }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from "next/server";
import prisma from "@brportais/prisma";
import { resolveTenant } from "@/src/core/tenants/resolveTenant";

function montarArvore(orgaos: any[], paiId: string | null): any[] {
    return orgaos
        .filter((o) => o.orgaoPaiId === paiId)
        .map((o) => ({
            ...o,
            subOrgaos: montarArvore(orgaos, o.id),
        }));
}


export async function GET(req: NextRequest) {
    try {
        const tenant = await resolveTenant(req);
        if (tenant instanceof NextResponse) return tenant;

        const { clienteId } = tenant;

        const orgaos = await prisma.organizacionalOrgao.findMany({
            where: {
                clienteId,
                ativo: true,
                excluidoEm: null,
            },
            include: {
                gestorAtual: true,
            },
            orderBy: { nome: "asc" },
        });

        const arvore = montarArvore(orgaos, null);

        return NextResponse.json({ sucesso: true, organograma: arvore });
    } catch (err: any) {
        console.error("ERRO PUBLIC ORGANOGRAMA:", err);
        return NextResponse.json(
            { sucesso: false, erro: "ERRO_GERAR_ORGANOGRAMA" },
            { status: 500 }
        );
    }
}

/* ========================== */
/*  REMUNERAÇÕES – PUBLIC    */
/* ========================== */

import { safeJson } from "./publicConfigs";

export type RemuneracaoPublic = {
  nomeServidor: string;
  matricula: string;
  cargo?: string | null;
  orgao?: string | null;
  mes: number;
  ano: number;
  remuneracaoBruta: number;
  descontos: number;
  remuneracaoLiquida: number;
};

export async function getPublicRemuneracoes(params: {
  page?: number;
  limit?: number;
  mes?: string;
  ano?: string;
  cargo?: string;
  orgao?: string;
}) {
  const query = new URLSearchParams();

  if (params.page) query.append("pagina", String(params.page));
  if (params.limit) query.append("limite", String(params.limit));
  if (params.mes) query.append("mes", params.mes);
  if (params.ano) query.append("ano", params.ano);
  if (params.cargo) query.append("cargo", params.cargo);
  if (params.orgao) query.append("orgao", params.orgao);

  try {
    const res = await fetch(
      `/api/servidores_remuneracao/public/remuneracoes?${query.toString()}`,
      { cache: "no-store" }
    );

    return (await safeJson(res)) as {
      sucesso: boolean;
      remuneracoes: RemuneracaoPublic[];
      pagination: {
        pagina: number;
        totalPaginas: number;
        total: number;
      };
    };
  } catch (err) {
    console.error("Erro ao buscar remunerações públicas:", err);
    return {
      sucesso: false,
      remuneracoes: [],
      pagination: { pagina: 1, totalPaginas: 1, total: 0 },
    };
  }
}

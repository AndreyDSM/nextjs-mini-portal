import { safeJson } from "./publicConfigs";

export async function listPublicContratos(params: {
  pagina?: number;
  limite?: number;
}) {
  const query = new URLSearchParams();

  if (params.pagina) query.append("pagina", String(params.pagina));
  if (params.limite) query.append("limite", String(params.limite));

  const res = await fetch(
    `/api/licitacoes/public/contratos?${query.toString()}`,
    { cache: "no-store" }
  );

  return safeJson(res);
}

export async function getPublicContrato(id: string) {
  const res = await fetch(
    `/api/licitacoes/public/contratos/${id}`,
    { cache: "no-store" }
  );

  return safeJson(res);
}

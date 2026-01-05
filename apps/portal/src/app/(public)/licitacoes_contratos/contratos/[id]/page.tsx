"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { formatCurrencyBR } from "@/src/core/utils/utils";
import { getPublicContrato } from "@/src/services/contratosPublic";

export default function ContratoPublicPage() {
  const { id } = useParams<{ id: string }>();
  const [contrato, setContrato] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  async function carregar() {
    setLoading(true);
    const res = await getPublicContrato(id);
    if (res?.sucesso) setContrato(res.data);
    setLoading(false);
  }

  function money(value: unknown): string {
    const n = Number(value ?? 0);
    return formatCurrencyBR(Number.isNaN(n) ? 0 : n);
  }

  useEffect(() => {
    if (id) carregar();
  }, [id]);

  if (loading) return <p>Carregando contrato...</p>;
  if (!contrato) return <p>Contrato não encontrado.</p>;

  return (
    <section className="p-6 space-y-4">
      <h1 className="text-2xl font-semibold">
        Contrato nº {contrato.numeroContrato}
      </h1>

      <div className="grid grid-cols-2 gap-3 text-sm">
        <div><strong>Fornecedor:</strong> {contrato.fornecedorNome}</div>
        <div><strong>Documento:</strong> {contrato.fornecedorDocumento}</div>
        <div><strong>Valor:</strong> {money(contrato.valor)}</div>
        <div>
          <strong>Vigência:</strong><br />
          {new Date(contrato.inicioVigencia).toLocaleDateString("pt-BR")}
          {" → "}
          {contrato.fimVigencia
            ? new Date(contrato.fimVigencia).toLocaleDateString("pt-BR")
            : "Indeterminado"}
        </div>
      </div>

      {contrato.processo && (
        <div className="mt-4">
          <h2 className="text-lg font-semibold">Processo</h2>
          <p className="text-sm">
            {contrato.processo.numeroProcesso}/{contrato.processo.ano} –{" "}
            {contrato.processo.objeto}
          </p>
        </div>
      )}

      {contrato.aditivos?.length > 0 && (
        <div className="mt-4">
          <h2 className="text-lg font-semibold">Aditivos</h2>
          <ul className="list-disc pl-5 text-sm">
            {contrato.aditivos.map((a: any) => (
              <li key={a.id}>
                {a.tipo}
                {a.valorAjuste && ` – ${money(a.valorAjuste)}`}
                {a.novaDataFim &&
                  ` – até ${new Date(a.novaDataFim).toLocaleDateString("pt-BR")}`}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

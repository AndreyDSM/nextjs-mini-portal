"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { formatCurrencyBR } from "@/src/core/utils/utils";
import { getPublicLicitacao, getPublicLicitacaoDocumentos } from "@/src/services/licitacoesPublic";
import { Table, TableColumn } from "@/src/components/ui/Table/Table";

export default function LicitacaoPublicDetalhePage() {
  const { id } = useParams<{ id: string }>();
  const [licitacao, setLicitacao] = useState<any>(null);
  const [documentos, setDocumentos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  async function carregar() {
    setLoading(true);

    const [resLicitacao, resDocs] = await Promise.all([
      getPublicLicitacao(id),
      getPublicLicitacaoDocumentos(id),
    ]);

    if (resLicitacao?.sucesso) setLicitacao(resLicitacao.data);
    if (resDocs?.sucesso) setDocumentos(resDocs.data);

    setLoading(false);
  }

  function money(value: unknown): string {
    const n = Number(value ?? 0);
    return formatCurrencyBR(Number.isNaN(n) ? 0 : n);
  }

  useEffect(() => {
    if (id) carregar();
  }, [id]);

  if (loading) return <p className="p-6">Carregando licitação...</p>;
  if (!licitacao) return <p className="p-6">Licitação não encontrada.</p>;

  /* =====================
     TABELA DOCUMENTOS
  ===================== */
  const documentosColumns: TableColumn<any>[] = [
    {
      header: "Tipo",
      render: (row) => row.tipo,
    },
    {
      header: "Descrição",
      render: (row) => row.descricao,
    },
    {
      header: "Acesso",
      render: (row) => (
        <a
          href={row.urlPublica}
          target="_blank"
          rel="noopener noreferrer"
          className="br-link"
        >
          Visualizar
        </a>
      ),
    },
  ];

  return (
    <section className="p-6 space-y-6">
      {/* =====================
          CABEÇALHO
      ===================== */}
      <header>
        <h1 className="text-2xl font-semibold">
          Processo {licitacao.numeroProcesso}/{licitacao.ano}
        </h1>

        <p className="text-slate-600 mt-1">
          {licitacao.orgaoNome}
        </p>

        <span className="inline-block mt-2 px-3 py-1 rounded-full text-xs bg-green-100 text-green-800">
          {licitacao.status}
        </span>
      </header>

      {/* =====================
          INFORMAÇÕES GERAIS
      ===================== */}
      <section className="bg-white border rounded-lg p-4">
        <h2 className="text-lg font-semibold mb-3">Informações da Licitação</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          <div>
            <strong>Modalidade:</strong> {licitacao.modalidade}
          </div>

          <div>
            <strong>Critério de Julgamento:</strong>{" "}
            {licitacao.criterioJulgamento}
          </div>

          <div>
            <strong>Valor Estimado:</strong>{" "}
            {money(licitacao.valorEstimado)}
          </div>

          <div>
            <strong>Data de Abertura:</strong>{" "}
            {new Date(licitacao.dataAbertura).toLocaleDateString("pt-BR")}
          </div>

          <div className="md:col-span-2">
            <strong>Objeto:</strong>
            <p className="mt-1 text-slate-600">{licitacao.objeto}</p>
          </div>
        </div>
      </section>

      {/* =====================
          FASES
      ===================== */}
      {licitacao.fases?.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold mb-2">Fases do Processo</h2>

          <ul className="list-disc pl-5 text-sm">
            {licitacao.fases.map((f: any) => (
              <li key={f.id}>
                {f.tipo}
                {f.abertaEm &&
                  ` – aberta em ${new Date(f.abertaEm).toLocaleDateString("pt-BR")}`}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* =====================
          DOCUMENTOS
      ===================== */}
      <section>
        <h2 className="text-lg font-semibold mb-2">Documentos</h2>

        <Table
          columns={documentosColumns}
          data={documentos}
          emptyMessage="Nenhum documento disponível."
        />
      </section>
    </section>
  );
}

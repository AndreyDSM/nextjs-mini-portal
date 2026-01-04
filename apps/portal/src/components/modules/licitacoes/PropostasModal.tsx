"use client";

import { useEffect, useState } from "react";
import { Button } from "@/src/components/ui/Button/Button";
import { Select } from "@/src/components/ui/Input/select";
import { Pagination } from "@/src/components/ui/Pagination/Pagination";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";
import {
  listPropostasAdmin,
  createPropostaAdmin,
  marcarPropostaVencedoraAdmin,
  listParticipantesAdmin,
  listItensAdmin,
  listLotesAdmin,
} from "@/src/services/licitacoesAdmin";
import { formatCurrencyBR } from "@/src/core/utils/utils";
import { CurrencyInput } from "@/src/components/ui/Input/CurrencyInput";

type TipoReferencia = "ITEM" | "LOTE";

function renderSituacao(situacao?: string) {
  switch (situacao) {
    case "VENCEDORA":
      return <span className="badge badge-success">🏆 Vencedora</span>;
    case "CLASSIFICADA":
      return <span className="badge badge-info">Classificada</span>;
    case "DESCLASSIFICADA":
      return <span className="badge badge-danger">Desclassificada</span>;
    default:
      return <span className="badge badge-muted">Pendente</span>;
  }
}


export function PropostasModal({
  processo,
  onClose,
}: {
  processo: any;
  onClose: () => void;
}) {
  const { showToast } = useToast();

  const [propostas, setPropostas] = useState<any[]>([]);
  const [pagina, setPagina] = useState(1);
  const [limite, setLimite] = useState(10);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [loading, setLoading] = useState(false);

  const [participantes, setParticipantes] = useState<any[]>([]);
  const [itens, setItens] = useState<any[]>([]);
  const [lotes, setLotes] = useState<any[]>([]);

  const [tipoRef, setTipoRef] = useState<TipoReferencia>("ITEM");

  const [form, setForm] = useState({
    participanteId: "",
    itemId: "",
    loteId: "",
    valor: 0,
  });

  // ==========================
  // LOADERS
  // ==========================
  async function carregar() {
    const res = await listPropostasAdmin({
      processoId: processo.id,
      page: pagina,
      limit: limite,
    });

    if (res.sucesso) {
      setPropostas(res.data);
      setTotalPaginas(res.pagination?.totalPages ?? 1);
    }
  }

  function money(value: unknown): string {
    const n = Number(value ?? 0);
    return formatCurrencyBR(Number.isNaN(n) ? 0 : n);
  }

  async function carregarAuxiliares() {
    const [pRes, iRes, lRes] = await Promise.all([
      listParticipantesAdmin(processo.id),
      listItensAdmin(processo.id),
      listLotesAdmin(processo.id),
    ]);

    if (pRes.sucesso) setParticipantes(pRes.data);
    if (iRes.sucesso) setItens(iRes.data);
    if (lRes.sucesso) setLotes(lRes.data);
  }

  useEffect(() => {
    carregar();
    carregarAuxiliares();
  }, [pagina, limite]);

  // ==========================
  // CRIAR PROPOSTA
  // ==========================
  async function criar() {
    if (!form.participanteId || !form.valor) {
      showToast("Preencha os campos obrigatórios", "error");
      return;
    }

    if (tipoRef === "ITEM" && !form.itemId) {
      showToast("Selecione um item", "error");
      return;
    }

    if (tipoRef === "LOTE" && !form.loteId) {
      showToast("Selecione um lote", "error");
      return;
    }

    setLoading(true);

    const payload =
      tipoRef === "ITEM"
        ? {
            participanteId: form.participanteId,
            itemId: form.itemId,
            valor: form.valor,
          }
        : {
            participanteId: form.participanteId,
            loteId: form.loteId,
            valor: form.valor,
          };

    const res = await createPropostaAdmin(processo.id, payload);

    setLoading(false);

    if (res.sucesso) {
      showToast("Proposta registrada", "success");
      setForm({ participanteId: "", itemId: "", loteId: "", valor: 0 });
      carregar();
    } else {
      showToast(res.erro, "error");
    }
  }

  // ==========================
  // RENDER
  // ==========================
  return (
    <div className="w-full max-w-5xl">
      <h2 className="text-lg font-semibold mb-4">Propostas</h2>

      {/* FORM */}
      <div className="section-card mb-4 grid grid-cols-1 md:grid-cols-4 gap-3">
        <Select
          label="Participante"
          value={form.participanteId}
          onChange={(e) =>
            setForm({ ...form, participanteId: e.target.value })
          }
          options={participantes
            .filter((p) => p.habilitado !== false)
            .map((p) => ({ value: p.id, label: p.razaoSocial }))}
        />

        <Select
          label="Tipo da proposta"
          value={tipoRef}
          onChange={(e) => {
            setTipoRef(e.target.value as TipoReferencia);
            setForm({ ...form, itemId: "", loteId: "" });
          }}
          options={[
            { value: "ITEM", label: "Por item" },
            { value: "LOTE", label: "Por lote" },
          ]}
        />

        {tipoRef === "ITEM" && (
          <Select
            label="Item"
            value={form.itemId}
            onChange={(e) =>
              setForm({ ...form, itemId: e.target.value })
            }
            options={itens.map((i) => ({
              value: i.id,
              label: i.descricao,
            }))}
          />
        )}

        {tipoRef === "LOTE" && (
          <Select
            label="Lote"
            value={form.loteId}
            onChange={(e) =>
              setForm({ ...form, loteId: e.target.value })
            }
            options={lotes.map((l) => ({
              value: l.id,
              label: `Lote ${l.numero} - ${l.descricao}`,
            }))}
          />
        )}

        <CurrencyInput
          label="Valor ofertado"
          value={form.valor}
          onChange={(v) =>
            setForm({ ...form, valor: Number(v) })
          }
        />

        <div className="md:col-span-4 flex justify-end">
          <Button onClick={criar} disabled={loading}>
            Registrar proposta
          </Button>
        </div>
      </div>

      {/* LISTAGEM */}
      <table className="table">
        <thead>
          <tr>
            <th>Participante</th>
            <th>Referência</th>
            <th>Valor</th>
            <th>Situação</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {propostas.map((p) => (
            <tr key={p.id}>
              <td>{p.participante.razaoSocial}</td>
              <td>
                {p.item
                  ? p.item.descricao
                  : p.lote
                  ? `Lote ${p.lote.numero} - ${p.lote.descricao}`
                  : "-"}
              </td>
              <td>{money(p.valor)}</td>
              <td>{renderSituacao(p.situacao)}</td>
              <td>
                <Button
                  className="btn-primary"
                  onClick={() =>
                    marcarPropostaVencedoraAdmin(p.id)
                  }
                >
                  Vencedora
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Pagination
        pagina={pagina}
        totalPaginas={totalPaginas}
        limite={limite}
        onPageChange={setPagina}
        onLimitChange={(v) => {
          setPagina(1);
          setLimite(v);
        }}
      />

      <div className="mt-6 flex justify-end">
        <Button className="btn-secondary" onClick={onClose}>
          Fechar
        </Button>
      </div>
    </div>
  );
}

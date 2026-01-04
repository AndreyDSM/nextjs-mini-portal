"use client";

import { useEffect, useState } from "react";
import { Button } from "@/src/components/ui/Button/Button";
import { Modal } from "@/src/components/ui/Modal";
import { useToast } from "@/src/components/ui/Toast/ToastProvider";

import {
  getPropostaVencedoraAdmin,
  listContratosAdmin,
} from "@/src/services/licitacoesAdmin";

import { formatCurrencyBR } from "@/src/core/utils/utils";

import { CriarContratoModal } from "./CriarContratoModal";
import { ContratoDetalhesModal } from "./ContratoDetalhesModal";
import { AditivosModal } from "./AditivosModal";

export function ContratosModal({
  processo,
  onClose,
}: {
  processo: any;
  onClose: () => void;
}) {
  const { showToast } = useToast();

  const [contratos, setContratos] = useState<any[]>([]);
  const [modal, setModal] = useState<null | "criar" | "detalhes" | "aditivos">(null);
  const [contratoSelecionado, setContratoSelecionado] = useState<any>(null);

  async function carregar() {
    const res = await listContratosAdmin(processo.id);
    if (res.sucesso) {
      setContratos(res.data);
    } else {
      showToast("Erro ao carregar contratos", "error");
    }
  }

  useEffect(() => {
    carregar();
    carregarPropostaVencedora();

  }, []);

  const contratoExistente = contratos.length > 0;
  const [propostaVencedora, setPropostaVencedora] = useState<any>(null);

  async function carregarPropostaVencedora() {
    const res = await getPropostaVencedoraAdmin(processo.id);
    if (res.sucesso) {
      setPropostaVencedora(res.data);
    }
  }

  return (
    <div className="w-full max-w-4xl space-y-4">
      <h2 className="text-lg font-semibold">Contratos</h2>

      {/* 🔹 AÇÃO PRINCIPAL */}
      {!contratos.length && propostaVencedora && (
        <Button onClick={() => setModal("criar")}>
          Criar contrato
        </Button>
      )}

      {!propostaVencedora && (
        <p className="text-sm text-slate-500">
          É necessário definir uma proposta vencedora antes de criar o contrato.
        </p>
      )}


      {/* 🔹 LISTAGEM */}
      {contratos.length === 0 ? (
        <p className="text-sm text-slate-500">
          Nenhum contrato registrado para este processo.
        </p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Nº Contrato</th>
              <th>Fornecedor</th>
              <th>Valor</th>
              <th>Vigência</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {contratos.map((c) => (
              <tr key={c.id}>
                <td>{c.numeroContrato}</td>
                <td>{c.fornecedorNome}</td>
                <td>{formatCurrencyBR(c.valor)}</td>
                <td>
                  {new Date(c.inicioVigencia).toLocaleDateString("pt-BR")}
                  {" → "}
                  {c.fimVigencia
                    ? new Date(c.fimVigencia).toLocaleDateString("pt-BR")
                    : "Indeterminado"}
                </td>
                <td className="flex gap-2">
                  <Button
                    onClick={() => {
                      setContratoSelecionado(c);
                      setModal("detalhes");
                    }}
                  >
                    Detalhar
                  </Button>

                  <Button
                    onClick={() => {
                      setContratoSelecionado(c);
                      setModal("aditivos");
                    }}
                  >
                    Aditivos
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* 🔹 MODAIS */}
      {modal === "criar" && (
        <Modal open onClose={() => setModal(null)}>
          <CriarContratoModal
            processo={processo}
            propostaVencedora={propostaVencedora}
            onClose={() => setModal(null)}
            onSuccess={carregar}
          />
        </Modal>
      )}

      {modal === "detalhes" && contratoSelecionado && (
        <Modal open onClose={() => setModal(null)}>
          <ContratoDetalhesModal
            contrato={contratoSelecionado}
            onClose={() => setModal(null)}
            onAditivos={() => setModal("aditivos")}
          />
        </Modal>
      )}

      {modal === "aditivos" && contratoSelecionado && (
        <Modal open onClose={() => setModal(null)}>
          <AditivosModal
            contrato={contratoSelecionado}
            onClose={() => setModal(null)}
          />
        </Modal>
      )}

      <div className="flex justify-end">
        <Button className="btn-secondary" onClick={onClose}>
          Fechar
        </Button>
      </div>
    </div>
  );
}
